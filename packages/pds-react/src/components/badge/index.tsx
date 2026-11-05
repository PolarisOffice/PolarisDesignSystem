'use client';

import { color, font, radius } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties } from 'react';
import type { BadgeProps, BadgeSize } from './types.js';

/**
 * PDS Figma `Component/Contents → badge` 실측.
 *
 * 2.0.0: 읽기만 하는 라벨로 좁혔다(2026-10-29 결정, B안). 1.x 의 selected · onClick(눌러서 켜고 끄기)은
 * Chip 선택 칩과 같은 일을 다른 생김새로 해서 한 필터 줄에 토글 두 가지가 섞였다 — 고르는 건 Chip 하나로 모은다.
 * 모양도 알약(누르는 칩)과 갈라 모서리 6 의 네모로 바꿨다. 높이 md 24 · sm 20.
 */
const SIZES: Record<BadgeSize, { height: number; padX: number; fontSize: string; lineHeight: string }> = {
  md: { height: 24, padX: 8, fontSize: font.body3Size, lineHeight: font.body3LineHeight },
  sm: { height: 20, padX: 6, fontSize: font.caption1Size, lineHeight: font.caption1LineHeight },
};

function BadgeBase({ children, size = 'md', className, ...rest }: BadgeProps) {
  if (process.env.NODE_ENV !== 'production' && ('onClick' in rest || 'selected' in rest)) {
    console.warn('[pds] Badge: 2.0.0 부터 누를 수 없어요(selected · onClick 제거). 눌러서 고르는 건 <Chip type="select"> 를 쓰세요.');
  }
  const s = SIZES[size] ?? SIZES.md;
  const style: CSSProperties = {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    height: s.height,
    padding: `0 ${s.padX}px`,
    borderRadius: radius.xs,
    background: color.fillNormal,
    color: color.labelNeutral,
    fontFamily: font.family,
    fontSize: s.fontSize,
    lineHeight: s.lineHeight,
    fontWeight: 500,
    whiteSpace: 'nowrap',
  };
  return (
    <span className={className} style={style}>
      {children}
    </span>
  );
}

/** 라벨은 children 으로 받는다. 축은 size(md · sm) 하나 */
export const Badge = withSupported(BadgeBase, { size: Object.keys(SIZES) });
