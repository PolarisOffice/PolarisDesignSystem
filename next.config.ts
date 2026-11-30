import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // 킷이 다른 repo(예: VibeAgent 상위 폴더) 안에 놓여도 Next 16 이 상위 lockfile 을
  // workspace root 로 오추론하지 않도록 고정. next dev/build 는 항상 킷 디렉터리에서
  // 실행되므로 cwd == 킷 루트.
  outputFileTracingRoot: process.cwd(),
  turbopack: {
    root: process.cwd(),
  },
  // 킷은 `npm run dev` 로 띄워 보는 게 기본 사용법이라 좌하단 Next.js 개발 도구 버튼이
  // 모든 사용자 화면에 뜬다 — 숨긴다. 에러 오버레이는 이 설정과 무관하게 그대로 뜬다.
  devIndicators: false,

  /**
   * 기존 PDS(VitePress) 사이트 URL 호환.
   *
   * 원본은 `cleanUrls` 를 켜지 않아 **운영 URL 이 전부 `.html` 로 끝난다**
   * (`/components/button.html`). 이식 후에도 기존 링크·북마크가 살아야 하므로 308 로 넘긴다.
   * 마지막 두 건은 원본 `vercel.json` 에 있던 것으로, 삭제된 dropdown 페이지를 select 로 보낸다.
   */
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      // `.html` 로 끝나는 모든 경로 → 확장자 제거
      { source: '/:path(.*)\\.html', destination: '/:path', permanent: true },
      // 원본은 <script>window.location.replace('/')</script> 스텁 페이지였다 — 진짜 308 로 대체
      { source: '/overview', destination: '/', permanent: true },
      // 리소스 페이지 폐지(2026-08-19) — Figma 링크는 헤더 아이콘, 에셋은 브랜드 로고 페이지
      { source: '/resources', destination: '/', permanent: true },
      // 컴포넌트 목록 페이지 숨김(2026-08-19) — 사이드바 라벨은 비링크, 첫 컴포넌트로 보낸다
      { source: '/components/dropdown', destination: '/components/select', permanent: true },
      // 2026-08-13 Color Palette 단독 페이지를 Roles 하단 축약 섹션으로 병합 — 구 앵커
      // (#po-blue 등)는 브라우저가 fragment 를 보존해 넘어오고 anchor-aliases 가 착지시킨다
      // 2026-08-19 Color 개요+Roles 를 /foundation/colors 한 페이지로 병합 — 구 URL 둘 다 직행
      // (팔레트→롤→컬러 체인 리다이렉트 회피). 구 앵커는 anchor-aliases 가 착지시킨다
      { source: '/foundation/color-roles', destination: '/foundation/colors', permanent: true },
      { source: '/foundation/color-palette', destination: '/foundation/colors', permanent: true },
      // 2026-08-25 브랜드 컬러·서체 페이지 폐지 — 내용이 파운데이션과 중복이라 각 정본으로 보낸다.
      // 구 앵커는 목적지에 대응 헤딩이 없어 상단 착지(별칭 미등록 — 값이 없는 별칭은 조용히 죽는다)
      { source: '/brand/colors', destination: '/foundation/colors', permanent: true },
      { source: '/brand/typeface', destination: '/foundation/typography', permanent: true },
      // 2026-08-25 AI 섹션을 스킬 다운로드 한 페이지로 축소 — 구 하위 라우트는 /ai 로
      { source: '/ai/skill', destination: '/ai', permanent: true },
      // 2026-10-29 Layout 페이지 폐지 — 자리별 값은 Spacing·Typography·Grid, 완성 예는 Templates
      { source: '/foundation/layout', destination: '/templates', permanent: true },
      // 2026-11-30 바깥에서 들어오던 깨진 주소(Vercel 애널리틱스) — 사이트 안에는 이런 링크가 없다.
      // Figma 이름(Input Field)으로 짐작한 주소
      { source: '/components/input-field', destination: '/components/input', permanent: true },
      // 메신저 · 이슈 트래커가 HTML 꼬리(</span></p>)까지 링크로 잡은 주소 — 페이지 이름까지만 쓴다
      { source: '/components/:slug([a-z0-9-]+)%3C:rest(.*)', destination: '/components/:slug', permanent: true },
      { source: '/components/:slug([a-z0-9-]+)%3c:rest(.*)', destination: '/components/:slug', permanent: true },
    ];
  },
};

export default nextConfig;
