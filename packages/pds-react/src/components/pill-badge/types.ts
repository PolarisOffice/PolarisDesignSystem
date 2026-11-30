import type { CSSProperties, ReactNode } from 'react';
import type { BadgeTone } from '../badge/types.js';

/** lg = 높이 29 · 글자 14 Bold / md = 24 · 13 / sm = 20 · 12 / xs = 18 동그라미(한 글자 · 숫자, 글자가 길면 알약으로 늘어난다) */
export type PillBadgeSize = 'lg' | 'md' | 'sm' | 'xs';

/**
 * 진한 색 알약 배지(2.1.0) — 새 기능 · 바뀜처럼 눈에 띄어야 하는 짧은 표시. 누를 수 없다.
 * 옅은 표시 · 회색 라벨은 Badge, 한 글자 네모는 Badge size="xs", 진행 상태는 StatusBadge.
 * 알약이라 칩 · 버튼 바로 옆에 두면 누르는 것처럼 보일 수 있다.
 */
export interface PillBadgeProps {
  /** 글자. 짧게(New · Update · 완료) */
  children: ReactNode;
  /** 색 — 뜻이 아니라 색만 정한다(Badge 와 같은 6색). @default 'red' */
  tone?: BadgeTone;
  /** @default 'md' */
  size?: PillBadgeSize;
  className?: string;
  style?: CSSProperties;
}
