import { PAGES, SITE_DESCRIPTION, SITE_TITLE, type PageMeta } from '@/lib/docs/pages';
import { TEMPLATES } from '@/templates/templates.data';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { BASE_PATH, IS_EMBED } from '@/lib/basePath';
import { SITE_URL } from '@/lib/hosting';

/**
 * /llms.txt — AI 가 이 사이트를 한 번에 파악하는 안내판(2026-11-16, 형식은 llmstxt.org).
 *
 * 사람용 HTML 은 메뉴·스타일이 섞여 AI 가 핵심을 놓친다. 여기서는 무엇이 있는지와 AI 가 읽기 좋은 원본
 * (DESIGN.md 전문 · 템플릿 글 버전 · MCP)이 어디 있는지만 적는다. 목록은 pages.ts · templates.data.ts 에서
 * 만든다 — 손으로 따로 쓰지 않으므로 페이지를 추가하면 자동으로 따라온다.
 * 정적 내보내기(PAX 동봉본)에서도 파일로 구워지게 force-static. 동봉본엔 /api 가 없어 그 링크는 뺀다.
 */
export const dynamic = 'force-static';

/** 공개 서버는 절대 주소, 그 밖은 basePath 를 붙인 상대 경로 */
const url = (path: string) => `${SITE_URL || ''}${BASE_PATH}${path}`;

const link = (p: Pick<PageMeta, 'path' | 'title' | 'description'>, href = url(p.path)) =>
  `- [${p.title}](${href})${p.description ? `: ${p.description}` : ''}`;

const inSection = (prefix: string) => (p: PageMeta) => !p.hidden && (p.path === prefix || p.path.startsWith(`${prefix}/`));

function body(): string {
  const pages = PAGES.filter((p) => !p.hidden);
  const foundation = pages.filter(inSection('/foundation'));
  const components = pages.filter(inSection('/components'));
  const templateIndex = pages.find((p) => p.path === '/templates');
  const page = (path: string) => pages.find((p) => p.path === path);

  const lines: string[] = [
    `# ${SITE_TITLE}`,
    '',
    `> ${SITE_DESCRIPTION}. React 컴포넌트 패키지 \`${PDS_PACKAGE}\` 와 디자인 토큰, 화면 템플릿을 제공한다.`,
    '',
    'AI 에게: PDS 로 화면을 만들 때는 컴포넌트를 새로 짜지 말고 패키지에서 import 해서 조합한다.',
    `설치는 \`npm i ${PDS_PACKAGE}\` 후 \`app/layout.tsx\` 맨 위에 \`import '${PDS_PACKAGE}/tokens.css'\` 를 한 번 넣는다.`,
    '색·간격·모서리는 토큰(var(--color-…) 등)으로만 쓰고, 컴포넌트 모양을 CSS 로 덮어쓰지 않는다.',
    '',
    '## AI 가 읽기 좋은 원본',
    '',
  ];

  if (!IS_EMBED) {
    lines.push(
      `- [DESIGN.md 전문](${url('/api/guide/design-content?name=pds&raw=1')}): 토큰 · 화면 조합 원칙 · 모든 컴포넌트의 사용 규칙과 예제가 한 파일에 있다. 먼저 이것을 읽는다`,
      `- [MCP 서버](${url('/api/mcp')}): AI 도구에 연결하면 컴포넌트 목록 · 코드 · 토큰을 직접 조회한다 (list_design_components · get_design_component · get_design_foundation)`,
    );
  }
  lines.push(`- [스킬 파일](${url('/pds-design-skill.zip')}): npm 을 쓸 수 없는 환경용. 컴포넌트 소스 · 토큰 CSS · 규칙 묶음`);
  const intro = [page('/'), page('/changelog'), page('/ai')].filter(Boolean) as PageMeta[];
  if (intro.length) lines.push('', '## 시작하기', '', ...intro.map((p) => link(p)));

  if (foundation.length) lines.push('', '## Foundation', '', ...foundation.map((p) => link(p)));
  if (components.length) lines.push('', '## Components', '', ...components.map((p) => link(p)));

  // 템플릿은 글 버전(/llm/templates/*.md)이 있다 — AI 에게는 그쪽을 준다
  if (templateIndex) {
    lines.push(
      '',
      '## Templates',
      '',
      `템플릿은 화면 한 장의 완성 코드다. 아래 링크는 AI 용 글 버전으로, 코드를 그대로 가져와 제목 · 문구 · 데이터만 바꿔 쓴다.`,
      '',
      link(templateIndex),
      ...TEMPLATES.map((t) => link({ path: `/templates/${t.slug}`, title: t.name, description: t.desc }, url(`/llm/templates/${t.slug}.md`))),
    );
  }

  const terms = page('/terms');
  if (terms) lines.push('', '## Optional', '', link(terms));
  return `${lines.join('\n')}\n`;
}

export function GET() {
  return new Response(body(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
