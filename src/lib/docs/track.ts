import { track as vercelTrack } from '@vercel/analytics';
import { analytics } from '@pable/analytics/next';

/**
 * 사이트 이벤트 — Vercel 과 pable Analytics 양쪽에 같은 이름 · 같은 값으로 보낸다(pable 은 커스텀 이벤트, "이벤트" 메뉴).
 * 검색어(query)만은 자유 입력 원문이라 pable 로 보내지 않는다.
 */
export function track(name: string, props: Record<string, string>) {
  vercelTrack(name, props);
  analytics.custom(name, Object.fromEntries(Object.entries(props).filter(([key]) => key !== 'query')));
}

/**
 * pable Analytics 기능 기록(웹페이지) — 다운로드 · 복사 · 검색 · 탭 · 테마.
 * 값은 소문자로 시작하는 소문자 · 숫자 · 밑줄 64자까지만 받아서, 경로 · 파일 이름을 그 모양으로 바꿔 보낸다
 * (`/components/button` → `components_button`, `DESIGN.md` → `design_md`). value 를 생략하면 지금 페이지다.
 * 공개키(env `NEXT_PUBLIC_PABLE_ANALYTICS_PUBLIC_KEY`)가 없거나 PAX 동봉 빌드면 보내지 않는다 — layout 이 수집 컴포넌트를 그리지 않아 호출이 무시된다.
 */
export function trackFeature(feature: string, action: string, value?: string) {
  const raw = value ?? (window.location.pathname === '/' ? 'home' : window.location.pathname);
  const token = raw.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  analytics.feature(feature, action, (/^[a-z]/.test(token) ? token : `n_${token}`).slice(0, 64));
}
