import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** 정사각 한 변(px). 아이콘 · 모서리 — 40: 24 · radius-sm(8), 32: 20 · radius-sm(8), 28: 16 · radius-xs(6) */
export type IconButtonSize = 40 | 32 | 28;

/** ghost = 평소 면 없음(기본) · filled = 회색 면 */
export type IconButtonVariant = 'ghost' | 'filled';
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 아이콘 노드. 아이콘 컴포넌트면 크기는 버튼이 정한다(size 를 적지 않는다). 문자열이면 자리표시 글리프를 그린다(문서 예제용) */
  icon?: ReactNode;
  /** @default 40 */
  size?: IconButtonSize;
  /** @default 'ghost' */
  variant?: IconButtonVariant;
  /**
   * 접근성 이름. 레이블이 없는 버튼이라 **반드시 준다** —
   * 그리고 PDS 규칙상 tooltip 을 함께 붙인다.
   */
  'aria-label'?: string;
}
