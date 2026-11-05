'use client';

import { useEffect } from 'react';

/**
 * 템플릿 화면이 문서 사이트의 테마 전환을 바로 따라가게 한다(2026-11-02).
 * 무플래시 스크립트(layout.tsx)는 처음 열 때 한 번만 테마를 정해서, 문서 페이지에서 라이트 · 다크를 바꿔도
 * 미리보기 iframe 은 옛 테마로 남았다.
 * - iframe 안: 같은 출처인 부모 문서의 html[data-theme] 을 지켜보고 그대로 옮긴다
 * - 새 창: 다른 탭에서 바꾸면 storage 이벤트로 받는다
 */
export default function ThemeFollow() {
  useEffect(() => {
    const html = document.documentElement;
    const apply = (t: string | null | undefined) => {
      if (t === 'light' || t === 'dark') html.dataset.theme = t;
    };
    const onStorage = (e: StorageEvent) => e.key === 'PDS-theme' && apply(e.newValue);
    window.addEventListener('storage', onStorage);

    let mo: MutationObserver | undefined;
    try {
      const parentHtml = window.parent !== window ? window.parent.document.documentElement : null;
      if (parentHtml) {
        apply(parentHtml.dataset.theme);
        mo = new MutationObserver(() => apply(parentHtml.dataset.theme));
        mo.observe(parentHtml, { attributes: true, attributeFilter: ['data-theme'] });
      }
    } catch {
      /* 다른 출처에 끼워졌으면 부모를 못 읽는다 — storage 만 따른다 */
    }
    return () => {
      window.removeEventListener('storage', onStorage);
      mo?.disconnect();
    };
  }, []);
  return null;
}
