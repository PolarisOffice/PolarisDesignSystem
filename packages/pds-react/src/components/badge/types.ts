import type { ReactNode } from 'react';

/** md = 높이 24 · 글자 13(body3) / sm = 높이 20 · 글자 12(caption1). 표 셀처럼 좁은 자리는 sm */
export type BadgeSize = 'md' | 'sm';

/**
 * 읽기만 하는 라벨(역할 · 속성 · 분류). 누를 수 없다 — 눌러서 고르는 건 Chip type="select",
 * 상태(완료 · 오류)는 Status Badge.
 * 2.0.0 에서 selected · onClick 을 뺐다(1.x 의 켜고 끄는 Badge 는 Chip type="select" 로 옮긴다).
 */
export interface BadgeProps {
  /** 라벨. 짧게(편집자 · Beta · 무료) */
  children: ReactNode;
  /** @default 'md' */
  size?: BadgeSize;
  className?: string;
}
