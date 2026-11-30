import type { CSSProperties, ReactNode } from 'react';

/**
 * 제목 단계.
 * - `page`: 화면 맨 위 제목(Heading2 24/700). 화면마다 하나
 * - `section`: 화면 안 구역 제목(Heading3 20/700)
 */
export type PageHeaderLevel = 'page' | 'section';

/** 보조 동작 하나 — 넓은 화면은 버튼, 좁은 화면은 더보기 메뉴 항목 */
export interface PageHeaderMoreAction {
  label: string;
  /** 16 선 아이콘. 버튼 왼쪽 · 메뉴 항목 왼쪽에 함께 쓴다 */
  icon?: ReactNode;
  onClick?: () => void;
}

export interface PageHeaderProps {
  title: ReactNode;
  /** 제목 아래 한 줄 설명(Body2 14) */
  description?: ReactNode;
  /**
   * 오른쪽 버튼 자리 — 주 버튼 하나. 크기는 PageHeader 가 정한다(size 를 주지 않는다):
   * page 40 · section 32, 좁은 화면(767 이하)은 둘 다 32.
   */
  actions?: ReactNode;
  /**
   * 보조 동작(내보내기 · 올리기처럼 자주 쓰지 않는 것). 넓은 화면에서는 `actions` 앞에 default 버튼으로,
   * 좁은 화면(767 이하)에서는 제목 줄 오른쪽 더보기(⋯) 메뉴로 접힌다. 주 버튼은 `actions` 에 하나만 둔다
   */
  moreActions?: PageHeaderMoreAction[];
  level?: PageHeaderLevel;
  /** 제목 태그. 기본 page=h1, section=h2 */
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: CSSProperties;
}
