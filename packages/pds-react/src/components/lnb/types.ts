import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';

/**
 * 모양.
 * - `text`: 글자만(시안 A — 가이드 사이트). 폭 240, 구분선 없음. 묶음이 많은 문서·설정형 앱
 * - `icon`: 아이콘 + 글자(시안 B). 폭 240, 오른쪽 선. 메뉴를 아이콘으로 빨리 찾는 업무 앱.
 *   항목 글자는 두 모양 모두 Body3 13
 *   `collapsed` 면 아이콘만 남는 64 레일(시안 C) — 표·편집처럼 가로 폭이 아까운 화면
 */
export type LnbVariant = 'text' | 'icon';

export interface LnbItem {
  label: ReactNode;
  /** variant="icon" 에서 쓴다. 18 칸에 그려진다(currentColor) — Icon 은 size={18} */
  icon?: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** 지금 화면 — 회색 면(fill-normal) + Medium, aria-current="page" */
  active?: boolean;
}

export interface LnbSection {
  /** 묶음 이름(선택). 흐린 12 · Medium */
  label?: ReactNode;
  items: LnbItem[];
}

export interface LnbProps {
  sections: LnbSection[];
  /** 기본 'text' */
  variant?: LnbVariant;
  /** variant="icon" 일 때 아이콘만 남는 64 레일로 접는다. 올리면 이름이 말풍선으로 뜬다 */
  collapsed?: boolean;
  /** 주면 맨 아래에 접기·펼치기 버튼을 둔다 */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** 기본 '메뉴' */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}
