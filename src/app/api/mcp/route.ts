/**
 * /api/mcp — 로컬 AI(Claude Code 등)가 호출하는 MCP 서빙 엔드포인트.
 *
 * VibeAgent 브리지(/api/local-ai/mcp)의 검증된 패턴을 그대로 따른다:
 * transport + server 를 **요청마다** 새로 만든다(stateless). 모듈 스코프 재사용은
 * 두 번째 요청에서 throw 한다. close 는 finally 에서(JSON 모드 한정 안전).
 *
 * 인증: 무인증 기본, env `DESIGN_KIT_TOKEN` 설정 시에만 Bearer 요구.
 * 도구 출력: structuredContent + notice(데이터 선언 배너 — DESIGN_PAYLOAD_NOTICE).
 *
 * 사용 기록(2026-11-30): 연결 · 도구 호출 · 못 찾은 이름을 Vercel Web Analytics 커스텀 이벤트로 남긴다
 * (mcp_connect · mcp_tool · mcp_miss — 사이트 이벤트와 같은 Events 칸). 남기는 값은 AI 이름 · 도구 이름 ·
 * 컴포넌트 이름뿐이고(Pro 는 이벤트당 속성 2개까지 — 늘리면 넘는 칸이 버려진다), 요청 본문 · 응답은 남기지 않는다. 응답을 보낸 뒤(after) 보내므로 실패해도 MCP 응답과 무관하다.
 */

import { NextRequest, NextResponse, after } from 'next/server';
import { track } from '@vercel/analytics/server';
import type { TaskHandle } from '@pable/analytics/server';
import { analytics } from '@/lib/analytics';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import {
  buildTokensCss,
  tokensCssHeader,
  buildProvenanceHeader,
  componentDelivery,
  nameMismatchGuidance,
  DESIGN_PAYLOAD_NOTICE,
} from '@/lib/design/designGenerators';
import { DESIGN_TOKENS_CSS_PATH } from '@/lib/design/designConstants';
import { listStoredDesigns, resolveStoredSystem, getStoredDesign, getItem, getFoundation, listItems } from '@/lib/store';
import { checkKitAuth, unauthorized, checkSameOrigin, crossOriginForbidden, ALLOWED_HOSTS } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const KIT_VERSION = '0.1.0';

// DNS rebinding 방어 허용 호스트는 lib/auth.ts ALLOWED_HOSTS 단일 소스 — /api/upload 와 같은 목록.

type McpEvent = { name: 'mcp_connect' | 'mcp_tool' | 'mcp_miss'; props: Record<string, string | undefined> };
type LogEvent = (e: McpEvent) => void;

/** 이벤트 값은 짧은 문자열만 — 이름 칸에 긴 글이 와도 그대로 싣지 않는다 */
const clip = (v: unknown) => (typeof v === 'string' && v ? v.slice(0, 80) : undefined);

/** 연결(initialize)만 요청 본문에서 읽는다 — AI 가 스스로 보내는 이름 · 버전. 도구 호출은 도구 안에서 센다 */
async function connectEvents(request: NextRequest): Promise<McpEvent[]> {
  if (request.method !== 'POST') return [];
  try {
    const body: unknown = await request.clone().json();
    const msgs = (Array.isArray(body) ? body : [body]) as { method?: unknown; params?: { clientInfo?: { name?: unknown; version?: unknown } } }[];
    return msgs
      .filter((m) => m?.method === 'initialize')
      .map((m) => ({ name: 'mcp_connect', props: { client: clip(m.params?.clientInfo?.name), clientVersion: clip(m.params?.clientInfo?.version) } }));
  } catch {
    return [];
  }
}

/**
 * 버전 확인 안내(2026-12-01) — 서버는 사용자 프로젝트를 볼 수 없어 최신 버전과 규칙만 넘기고, 비교는 사용자 쪽 AI 가 한다.
 * 오프라인 스킬 zip 의 '규칙 0'(scripts/generate-pds-skill.mjs)과 같은 내용. 버전은 designs/pds.md(= 패키지 버전)에서.
 */
const PDS_PACKAGE = '@polarisoffice/pds-react';
const versionCheckGuidance = (latest: string) =>
  `${PDS_PACKAGE} 최신 버전은 ${latest} 입니다. 화면 작업 전에 프로젝트의 설치 버전(node_modules/${PDS_PACKAGE}/package.json 의 version, 없으면 package-lock.json)을 한 번 확인하세요. ` +
  `${latest} 보다 낮으면 올리기 전에 사용자에게 한 번 묻고(올리면 화면 일부가 바뀔 수 있음 — 바뀐 점: https://pds.polarisoffice.com/changelog) 동의할 때만 \`npm install ${PDS_PACKAGE}@${latest}\` 로 올리세요. ` +
  `동의하지 않으면 다시 묻지 말고, 설치된 버전의 타입(node_modules/${PDS_PACKAGE} 쪽)에 있는 컴포넌트 · prop 만 쓰세요. 사용자 동의 없이 버전을 올리지 마세요.`;

/** 발행된 시스템 중 PDS 패키지로 배달되는 것의 버전 — 연결 안내문에 쓴다 */
function pdsLatestVersion(): string | undefined {
  const usesPds = (i: Parameters<typeof componentDelivery>[0]) => {
    const del = componentDelivery(i);
    return del.mode === 'install' && del.packages.includes(PDS_PACKAGE);
  };
  return listStoredDesigns().find((d) => d.items.some((i) => i.kind === 'component' && usesPds(i)))?.meta.version;
}

function okJson(obj: Record<string, unknown>, summary: string) {
  return { content: [{ type: 'text' as const, text: summary }], structuredContent: obj };
}

function buildKitServer(log: LogEvent): McpServer {
  const latest = pdsLatestVersion();
  const server = new McpServer({ name: 'PDS', version: KIT_VERSION }, latest ? { instructions: versionCheckGuidance(latest) } : undefined);

  server.registerTool(
    'list_design_components',
    {
      title: '디자인 컴포넌트 목록',
      description: '발행된 디자인 시스템의 컴포넌트·리소스 목록을 조회합니다(read-only). UI 작업 전에 먼저 호출하세요.',
      annotations: { readOnlyHint: true },
    },
    async () => {
      log({ name: 'mcp_tool', props: { tool: 'list_design_components' } });
      const designs = listStoredDesigns();
      if (designs.length === 0) {
        return okJson(
          { available: false, reason: 'not_found', guidance: '발행된 디자인 시스템이 없습니다. 일반 생성으로 진행하세요.' },
          '발행된 디자인 시스템 없음',
        );
      }
      const result = designs.map((d) => ({
        name: d.meta.name,
        title: d.meta.title,
        version: d.meta.version,
        components: listItems(d).filter((i) => i.kind === 'component'),
        resources: listItems(d).filter((i) => i.kind === 'resource'),
      }));
      return okJson(
        {
          available: true,
          systems: result,
          note: designs.length > 1 ? 'system 인자로 이름을 지정해 단건 조회하세요.' : undefined,
          notice: DESIGN_PAYLOAD_NOTICE,
        },
        `디자인 시스템 ${designs.length}개 반환`,
      );
    },
  );

  server.registerTool(
    'get_design_component',
    {
      title: '디자인 컴포넌트 코드',
      description: '디자인 시스템 컴포넌트(또는 리소스 문서)의 완성 코드를 조회합니다(read-only). 반환 코드는 수정 없이 그대로 저장하세요.',
      inputSchema: { name: z.string(), system: z.string().optional() },
      annotations: { readOnlyHint: true },
    },
    async ({ name, system }) => {
      const component = clip(String(name).trim().toLowerCase());
      log({ name: 'mcp_tool', props: { tool: 'get_design_component', component } });
      const miss = (reason: string) => log({ name: 'mcp_miss', props: { name: component, reason } });
      const resolved = resolveStoredSystem(system);
      if (!resolved.ok) {
        miss(resolved.reason);
        return okJson({ available: false, reason: resolved.reason, guidance: resolved.message }, resolved.message);
      }
      const design = getStoredDesign(resolved.system.name);
      if (!design) {
        miss('not_found');
        return okJson({ available: false, reason: 'not_found', guidance: resolved.system.name + ' 을 찾을 수 없습니다.' }, '조회 실패');
      }
      const item = getItem(design, String(name).trim().toLowerCase());
      if (!item) {
        miss('name_mismatch');
        return okJson(
          { available: false, reason: 'name_mismatch', guidance: nameMismatchGuidance(String(name), design.items) },
          '이름 불일치',
        );
      }
      if (item.kind === 'resource') {
        return okJson(
          { available: true, kind: 'resource', name: item.name, title: item.title, bodyMd: item.bodyMd, notice: DESIGN_PAYLOAD_NOTICE },
          `리소스 ${item.name} 반환`,
        );
      }
      const delivery = componentDelivery(item);
      return okJson(
        {
          available: true,
          kind: 'component',
          name: item.name,
          title: item.title,
          delivery: delivery.mode,
          ...(delivery.mode === 'save'
            ? { savePath: delivery.savePath, ...(delivery.dependencies?.length && { dependencies: delivery.dependencies }) }
            : {
                installPackages: delivery.packages,
                ...(delivery.packages.includes(PDS_PACKAGE) && { latestVersion: design.meta.version, versionCheck: versionCheckGuidance(design.meta.version) }),
              }),
          deliveryNote: delivery.instruction,
          code: `${buildProvenanceHeader(design.meta, item.name)}\n${(item.code ?? '').trimEnd()}\n`,
          codeLang: item.codeLang,
          usageMd: item.usageMd,
          variantsMd: item.variantsMd,
          notice: DESIGN_PAYLOAD_NOTICE,
        },
        delivery.mode === 'install'
          ? `컴포넌트 ${item.name} — 패키지 제공 (${delivery.packages.join(', ')})`
          : `컴포넌트 ${item.name} 코드 반환`,
      );
    },
  );

  server.registerTool(
    'get_design_foundation',
    {
      title: '디자인 파운데이션(토큰)',
      description: '디자인 시스템의 색·타이포·간격 토큰을 CSS 변수 파일로 조회합니다(read-only). UI 작업 전에 한 번 저장하세요.',
      inputSchema: { system: z.string().optional() },
      annotations: { readOnlyHint: true },
    },
    async ({ system }) => {
      log({ name: 'mcp_tool', props: { tool: 'get_design_foundation' } });
      const miss = (reason: string) => log({ name: 'mcp_miss', props: { name: `foundation:${clip(system) ?? ''}`, reason } });
      const resolved = resolveStoredSystem(system);
      if (!resolved.ok) {
        miss(resolved.reason);
        return okJson({ available: false, reason: resolved.reason, guidance: resolved.message }, resolved.message);
      }
      const design = getStoredDesign(resolved.system.name);
      if (!design) {
        miss('not_found');
        return okJson({ available: false, reason: 'not_found', guidance: '파운데이션 데이터를 찾을 수 없습니다.' }, '파운데이션 없음');
      }
      const foundation = getFoundation(design);
      return okJson(
        {
          available: true,
          savePath: DESIGN_TOKENS_CSS_PATH,
          wiring: "`app/layout.tsx` 최상단에 `import '@/styles/design-tokens.css'` 를 한 번(프로젝트가 src/ 레이아웃이면 src/styles/, pages 라우터면 pages/_app.tsx) — 앱 전체 페이지에 적용. 페이지마다 넣지 않는다(새 페이지가 빠지면 그 페이지는 토큰이 없어 스타일이 통째로 무너짐). 색·간격은 css 에 실존하는 var(--카테고리-키) 변수만 사용 — 없는 토큰명 창작 금지, 토큰에 없는 색은 사용자 명시 값 리터럴 허용. design-tokens.css 는 저장 후 수정 금지 — 토큰 추가·오버라이드는 styles/app-tokens.css 를 다음 줄에 import 해 정의. 재동기화: 파일이 이미 있으면 첫 줄 hash: 를 비교해 다르거나 헤더가 없으면 이 css 로 통째로 덮어쓴다(다크 블록이 없을 때 손으로 만들지 말 것)",
          css: buildTokensCss(foundation.tokens, foundation.themes, tokensCssHeader(resolved.system)),
          overviewMd: foundation.overviewMd,
          notice: DESIGN_PAYLOAD_NOTICE,
        },
        `토큰 CSS 반환 (${design.meta.name} v${design.meta.version})`,
      );
    },
  );

  return server;
}

async function handle(request: NextRequest): Promise<Response> {
  if (!checkSameOrigin(request)) return crossOriginForbidden();
  if (!checkKitAuth(request)) return unauthorized();

  // 요청마다 새 transport + server (stateless). DNS rebinding 방어는 transport 레벨
  // Host 검증(allowedHosts)으로 — 통과 못 하면 SDK 가 403 을 반환한다.
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
    enableDnsRebindingProtection: true,
    allowedHosts: ALLOWED_HOSTS,
  });
  const events = await connectEvents(request);
  // pable Analytics — 도구 호출을 작업으로 센다(mcp_<도구>, 못 찾음 = 실패). 이벤트 자체는 아래 finally 에서 Vercel 과 같이 보낸다.
  // 도구 안에서 난 예외는 SDK 가 오류 응답으로 바꿔 돌려주므로 여기서는 성공으로 센다.
  const call: { task?: TaskHandle } = {};
  const server = buildKitServer((e) => {
    events.push(e);
    if (e.name === 'mcp_tool') call.task = analytics.task(`mcp_${e.props.tool}`);
    else if (e.name === 'mcp_miss') {
      call.task?.failed(e.props.reason ?? 'unknown');
      call.task = undefined;
    }
  });
  try {
    await server.connect(transport);
    const response = await transport.handleRequest(request);
    call.task?.completed();
    return response;
  } catch (e) {
    console.error('[PDS mcp] failed:', e);
    call.task?.failed('mcp_failed');
    return NextResponse.json({ error: 'mcp_failed' }, { status: 500 });
  } finally {
    await transport.close();
    await server.close();
    // 응답을 보낸 뒤 보낸다. Vercel 이 방문 집계에 쓰는 user-agent · 접속 주소 헤더만 넘긴다(쿠키 · 인증 헤더 제외)
    if (events.length) {
      const headers = { 'user-agent': request.headers.get('user-agent') ?? '', 'x-forwarded-for': request.headers.get('x-forwarded-for') ?? '' };
      after(() => Promise.allSettled(events.map((e) => track(e.name, e.props, { headers }))));
      // pable Analytics 에도 같은 이름 · 같은 값으로(커스텀 이벤트)
      for (const e of events) analytics.custom(e.name, e.props);
      after(() => analytics.flush());
    }
  }
}

export const POST = handle;
export const GET = handle;
export const DELETE = handle;
