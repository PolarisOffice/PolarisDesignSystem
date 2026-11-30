import type { ReactNode } from 'react';

/**
 * md = 높이 24 · 글자 13(body3) / sm = 높이 20 · 글자 12(caption1). 표 셀처럼 좁은 자리는 sm.
 * xs = 한 글자 네모 18 — 다른 크기와 같은 옅은 색(2.1.0). 진하게 눈에 띄는 한 글자 · 숫자는 PillBadge size="xs"
 */
export type BadgeSize = 'md' | 'sm' | 'xs';

/**
 * 색. 뜻이 아니라 색만 정한다(2.1.0) — 어떤 뜻에 어떤 색을 쓸지는 가이드 표를 따른다.
 * neutral 은 회색 면 + 기본 글자(2.0 모양), 나머지는 같은 색 글자 + 같은 색 12% 바탕.
 */
export type BadgeTone = 'neutral' | 'red' | 'blue' | 'green' | 'orange' | 'purple';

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
  /** @default 'neutral' */
  tone?: BadgeTone;
  className?: string;
}
