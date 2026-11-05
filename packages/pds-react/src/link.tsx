'use client';

import { createContext, useContext } from 'react';

import type { ElementType, ReactNode } from 'react';

/**
 * 링크 부품 — PDS 가 href 를 그릴 때 쓰는 요소(2026-11-02). 기본은 일반 <a>.
 *
 * 일반 <a> 는 누를 때 브라우저가 페이지를 통째로 다시 불러와 메뉴까지 깜빡인다. Next.js 앱은 앱에 한 번
 * <PdsProvider link={Link}> 를 두면 ListRow · Card · Gnb · Lnb · Button · 템플릿의 링크가 전부 Next 링크가 되어
 * 바뀐 부분만 갈아 끼운다. 링크마다 적는 방식은 두지 않는다 — 하나라도 빠뜨리면 그 링크만 깜빡인다.
 */
const LinkContext = createContext<ElementType>('a');

export interface PdsProviderProps {
  /**
   * href 를 그릴 링크 부품. Next.js 는 `import Link from 'next/link'` 의 Link 를 넘긴다. 없으면 일반 <a>.
   * Link 는 함수라 서버 컴포넌트(app/layout.tsx)에서 바로 넘길 수 없다 — 'use client' 파일(app/providers.tsx)에서 감싼다
   */
  link?: ElementType;
  children: ReactNode;
}

/** 앱에 한 번 — PDS 설정을 아래 모든 컴포넌트에 내려준다 */
export function PdsProvider({ link = 'a', children }: PdsProviderProps) {
  return <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
}

/** 컴포넌트 안에서 링크 부품을 꺼낸다(PdsProvider 가 없으면 <a>) */
export const useLinkComponent = () => useContext(LinkContext);
