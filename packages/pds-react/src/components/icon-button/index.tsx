'use client';

import { cloneElement, isValidElement, useState } from 'react';

import { color, controlRadius } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties } from 'react';
import type { IconButtonProps, IconButtonSize } from './types.js';

/**
 * PDS docs/components — 레이블 없는 아이콘 전용 버튼.
 *
 * **반드시 tooltip 을 동반**하고 파괴적 액션에는 쓰지 않는다(레이블 있는 버튼을 쓴다).
 */
/**
 * 아이콘은 새 아이콘 세트(16 · 20 · 24 · 32) 기준. 레이블이 없으니 같은 높이의 Button 보다 한 단계 크게 —
 * 40 = 24, 32 = 20, 28 = 16 (2026-11-26 Figma, 2.1.0 — 그전엔 40 = 20, 32 · 28 = 16)
 */
const SIZES: Record<IconButtonSize, { box: number; glyph: number }> = {
  40: { box: 40, glyph: 24 },
  32: { box: 32, glyph: 20 },
  28: { box: 28, glyph: 16 },
};

/**
 * 넘겨받은 아이콘에 버튼 크기의 아이콘 크기를 준다 — 쓰는 쪽이 size 를 적지 않아도 되고, 적어도 버튼 규칙이 이긴다.
 * 아이콘 컴포넌트는 size 로, <svg> 는 width · height 로 맞춘다. 서버 컴포넌트에서 넘긴 아이콘은
 * 이미 <svg> 로 그려져 오므로(1.25em) svg 쪽이 없으면 크기가 안 바뀐다. 그 밖의 DOM 요소(img 등)는 건드리지 않는다.
 */
function sized(icon: IconButtonProps['icon'], glyph: number) {
  if (!isValidElement<{ size?: number; width?: number; height?: number }>(icon)) return icon;
  if (icon.type === 'svg') return cloneElement(icon, { width: glyph, height: glyph });
  return typeof icon.type === 'string' ? icon : cloneElement(icon, { size: glyph });
}

/** 아이콘을 안 넘겼을 때의 자리표시 — 문서 예제가 모양만 볼 때 쓴다 */
function Placeholder({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <circle cx="10" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}

function IconButtonBase({ icon, size = 40, variant = 'ghost', disabled, style, ...rest }: IconButtonProps) {
  const [hover, setHover] = useState(false);
  // 누르는 동안 — Figma State=Pressed(interaction/pressed)와 같다(D1)
  const [pressed, setPressed] = useState(false);
  const s = SIZES[size] ?? SIZES[40];

  const face: CSSProperties = {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: s.box,
    height: s.box,
    padding: 0,
    border: 'none',
    // 모서리는 같은 높이의 Button 과 같다 — 40 · 32 = radius-sm(8), 28 = radius-xs(6) (2026-11-20 Figma)
    borderRadius: controlRadius(s.box),
    // ghost = 평소 면 없음 · filled = 회색 면(툴바처럼 버튼임을 늘 보여야 할 때) — 2026-11-04 D1 피그마 등록과 함께
    background:
      pressed && !disabled
        ? color.interactionPressed
        : variant === 'filled'
          ? hover && !disabled ? color.fillStrong : color.fillNormal
          : hover && !disabled ? color.interactionHover : 'transparent',
    color: color.labelNeutral,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background-color 120ms ease-out',
    ...(disabled ? { opacity: 0.4 } : null),
    ...style,
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={face}
      {...rest}
    >
      {icon && typeof icon !== 'string' ? sized(icon, s.glyph) : <Placeholder size={s.glyph} />}
    </button>
  );
}

export const IconButton = withSupported(IconButtonBase, { size: [40, 32, 28], variant: ['ghost', 'filled'], acceptsChildren: false });
