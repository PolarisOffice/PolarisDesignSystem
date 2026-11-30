import { color, font, radius } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties } from 'react';
import type { NewBadgeProps, NewBadgeSize } from './types.js';

/**
 * PDS Figma `Component/Contents → Badge`(New, 4139:10769) 실측 — 새로 생긴 항목 표시(2.0.0 신설).
 * 면 state-new, 글자 흰색. sm 은 'N' 네모(size3), md·lg 는 'New' 알약.
 * 누를 수 없다. 회색 라벨은 Badge, 상태는 StatusBadge 를 쓴다.
 */
const SIZES: Record<NewBadgeSize, CSSProperties> = {
  sm: { width: 18, height: 18, borderRadius: radius.xxs, fontSize: font.caption1Size, lineHeight: font.caption1LineHeight, fontWeight: 500 },
  md: { height: 24, padding: '0 8px', borderRadius: radius.full, fontSize: font.body3Size, lineHeight: font.body3LineHeight, fontWeight: 500 },
  lg: { height: 29, padding: '0 12px', borderRadius: radius.full, fontSize: font.body2Size, lineHeight: font.body2LineHeight, fontWeight: 700 },
};

function NewBadgeBase({ size = 'sm', className, style }: NewBadgeProps) {
  const s: CSSProperties = {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    background: color.stateNew,
    color: color.staticWhite,
    fontFamily: font.family,
    whiteSpace: 'nowrap',
    ...SIZES[size],
    ...style,
  };
  // sm 의 'N' 은 글자만으로 뜻이 안 읽혀 이름을 붙인다
  if (size === 'sm') return <span role="img" aria-label="새 항목" className={className} style={s}>N</span>;
  return <span className={className} style={s}>New</span>;
}

/** @deprecated 2.1.0 — PillBadge(알약 · xs 동그라미)를 쓰세요. 동작은 그대로 */
export const NewBadge = withSupported(NewBadgeBase, { size: ['sm', 'md', 'lg'], acceptsChildren: false });
