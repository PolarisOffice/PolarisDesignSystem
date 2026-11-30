import { color, font, radius } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties } from 'react';
import type { BadgeTone } from '../badge/types.js';
import type { PillBadgeProps, PillBadgeSize } from './types.js';

/**
 * PDS Figma `Component/Contents → PillBadge`(4139:10769, 구 NewBadge) — 2.1.0 에서 NewBadge 를 넓혔다
 * (2026-11-10 결정: 글자 자유 · Tone 6색 · Size lg · md · sm). 면은 tone 색, 글자 흰색.
 * 구 NewBadge 의 N 네모는 Badge size="xs" 로 옮겼다.
 */
const SIZES: Record<PillBadgeSize, CSSProperties> = {
  lg: { height: 29, padding: '0 12px', fontSize: font.body2Size, lineHeight: font.body2LineHeight, fontWeight: 700 },
  md: { height: 24, padding: '0 8px', fontSize: font.body3Size, lineHeight: font.body3LineHeight, fontWeight: 500 },
  sm: { height: 20, padding: '0 7px', fontSize: font.caption1Size, lineHeight: font.caption1LineHeight, fontWeight: 500 },
  // 동그라미 — 한 글자면 18×18 원, 숫자가 두 자리 이상이면 알약으로 늘어난다
  xs: { height: 18, minWidth: 18, padding: '0 4px', fontSize: font.caption1Size, lineHeight: font.caption1LineHeight, fontWeight: 500 },
};

/** 면 색 — Badge 와 같은 변수, neutral 만 진한 회색(label-alternative) */
const TONES: Record<BadgeTone, string> = {
  red: color.stateNew,
  blue: color.stateInfo,
  green: color.stateSuccess,
  orange: color.stateWarning,
  purple: color.aiNormal,
  neutral: color.labelAlternative,
};

function PillBadgeBase({ children, tone = 'red', size = 'md', className, style }: PillBadgeProps) {
  const s: CSSProperties = {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderRadius: radius.full,
    background: TONES[tone] ?? TONES.red,
    color: color.staticWhite,
    fontFamily: font.family,
    whiteSpace: 'nowrap',
    ...(SIZES[size] ?? SIZES.md),
    ...style,
  };
  return (
    <span className={className} style={s}>
      {children}
    </span>
  );
}

/** 글자는 children. 축은 tone(색) · size(lg · md · sm · xs) */
export const PillBadge = withSupported(PillBadgeBase, { tone: Object.keys(TONES), size: Object.keys(SIZES) });
