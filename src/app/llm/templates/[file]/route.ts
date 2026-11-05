import { readFileSync } from 'node:fs';
import path from 'node:path';
import { TEMPLATES, templateBySlug, type TemplateMeta } from '@/templates/templates.data';
import { PDS_PACKAGE } from '@/lib/docs/package';

/**
 * 템플릿의 AI 용 글 버전 — /llm/templates/{slug}.md (2026-11-02 신설).
 *
 * 템플릿 페이지의 [URL 복사] 가 이 주소를 준다. 사용자는 AI 채팅에 붙여 넣고 "이 템플릿으로 ○○ 화면 만들어 줘" 라고만 한다.
 * AI 가 매번 새로 짜지 않도록 맨 위에 "코드를 그대로 가져와 이름 · 문구 · 데이터만 바꾼다" 를 박고, 코드 전문을 싣는다.
 * 원본은 템플릿 페이지와 같다(templates.data.ts + src/templates/{slug}.tsx) — 손으로 따로 쓰지 않는다.
 * 정적 내보내기(PAX 동봉본)에서도 파일로 구워지게 force-static.
 */
export const dynamic = 'force-static';

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ file: `${t.slug}.md` }));
}

const list = (items: string[]) => items.map((x) => `- ${x}`).join('\n');

function markdown(t: TemplateMeta, code: string): string {
  return `# PDS 템플릿 · ${t.name}

> AI 에게: 이 템플릿으로 화면을 만들 때는 아래 **코드를 그대로 가져와** 제목 · 문구 · 데이터 상수만 바꾸세요.
> 배치(Container · Stack · 순서)와 컴포넌트는 바꾸지 않습니다. 컴포넌트는 \`${PDS_PACKAGE}\` 에서 import 하고, 없는 컴포넌트를 지어내지 않습니다.
> 패키지가 없으면 \`npm i ${PDS_PACKAGE}\` 후 \`app/layout.tsx\` 맨 위에 \`import '${PDS_PACKAGE}/tokens.css'\` 를 한 번 넣습니다.

${t.lead}

## 언제 써요

${t.when}

${list(t.notFor.map(([slug, why]) => `${why} → ${templateBySlug(slug)?.name ?? slug} 템플릿`))}

## 화면 구조 (위에서 아래)

${t.structure.map((x, i) => `${i + 1}. **${x.title}**: ${x.desc}`).join('\n')}

## 쓰는 컴포넌트

${t.components.map((c) => c.name).join(' · ')}

## 지킬 것

${list(t.do)}

## 하지 말 것

${list(t.dont)}

## 좁은 화면에서

${list(t.small)}

## 자리별 값

| 자리 | 값 |
| --- | --- |
${t.spec.map((r) => `| ${r.area} | ${r.value.replace(/\|/g, '\\|')} |`).join('\n')}

## 구현 메모

${list(t.notes)}

## 템플릿 코드 (\`${t.slug}.tsx\`)

\`\`\`tsx
${code.trimEnd()}
\`\`\`
`;
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const t = templateBySlug(file.replace(/\.md$/, ''));
  if (!t || !file.endsWith('.md')) return new Response('Not found', { status: 404 });
  const code = readFileSync(path.join(process.cwd(), 'src/templates', `${t.slug}.tsx`), 'utf8');
  return new Response(markdown(t, code), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
