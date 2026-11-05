import type { ReactNode } from 'react';
import ThemeFollow from './ThemeFollow';

/** 템플릿 화면(/template-view/*) 공통 — 문서 사이트 테마 전환을 따라간다 */
export default function TemplateViewLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ThemeFollow />
      {children}
    </>
  );
}
