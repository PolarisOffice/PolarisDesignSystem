'use client';

import { useState } from 'react';

import { color, font, motion } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { useLinkComponent } from '../../link.js';

import type { CSSProperties } from 'react';
import type { ListRowProps } from './types.js';

/**
 * PDS Figma `Component/Contents → List Row` (2.0.0 신설).
 *
 * 목록·설정 화면의 한 줄. 왼쪽 아이콘(선택) + 제목·설명 + 오른쪽 하나(값·Toggle·Button 32·이동 화살표).
 * 최소 높이 56(설명이 있으면 72 안팎), 위아래 12 · 좌우 16 · 사이 12. 행 사이 구분선은 두지 않는다 —
 * 여러 행은 카드(테두리 line-neutral, 모서리 12) 안에 붙여 쌓는다.
 */
const row: CSSProperties = {
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  width: '100%',
  minHeight: 56,
  // 좌우 16. Card flush 안에서는 카드가 넘겨준 값(카드 안쪽 20)을 써서 카드 제목과 시작선이 맞는다
  padding: '12px var(--pds-list-row-pad-x, 16px)',
  margin: 0,
  border: 'none',
  background: 'transparent',
  color: color.labelNormal,
  fontFamily: font.family,
  textAlign: 'left',
  textDecoration: 'none',
};

function Chevron() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" style={{ flexShrink: 0, color: color.labelAssistive }}>
      {/* Figma Icon 세트 chevron-right 24 경로(2026-11-24 개정) — 20 으로 줄여 그린다 */}
      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ListRowBase({ title, description, leading, trailing, chevron = false, onClick, href, className, style }: ListRowProps) {
  const [hovered, setHovered] = useState(false);
  const Link = useLinkComponent();
  const interactive = Boolean(onClick || href);
  const content = (
    <>
      {leading && (
        <span aria-hidden style={{ display: 'flex', flexShrink: 0, width: 24, height: 24, alignItems: 'center', justifyContent: 'center', color: color.labelNeutral }}>
          {leading}
        </span>
      )}
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: '1 1 auto', minWidth: 0 }}>
        <span style={{ fontSize: font.body2Size, lineHeight: font.body2LineHeight, fontWeight: 500, color: color.labelNormal }}>{title}</span>
        {description && (
          <span style={{ fontSize: font.body3Size, lineHeight: font.body3LineHeight, color: color.labelAlternative }}>{description}</span>
        )}
      </span>
      {trailing && (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: font.body2Size,
            lineHeight: font.body2LineHeight,
            color: color.labelAlternative,
            flexShrink: 0,
            // 글자 값은 줄의 60% 까지만 — 넘으면 그 안에서 줄을 바꾼다(2026-11-02). 짧은 값(날짜 · 상태)은 한 줄 그대로,
            // 긴 제목 · 이메일은 좁은 화면에서 줄 밖으로 넘치지 않고, 왼쪽 제목은 늘 40% 이상을 지킨다.
            // Toggle · Select · Button 같은 조작은 제 폭 그대로
            ...(typeof trailing === 'string' || typeof trailing === 'number'
              ? { maxWidth: '60%', justifyContent: 'flex-end', textAlign: 'right', wordBreak: 'keep-all', overflowWrap: 'anywhere' }
              : null),
          }}
        >
          {trailing}
        </span>
      )}
      {chevron && <Chevron />}
    </>
  );
  const s: CSSProperties = {
    ...row,
    ...(interactive ? { cursor: 'pointer', transition: `background-color ${motion.durationFast} ${motion.easeOut}` } : null),
    ...(interactive && hovered ? { background: color.interactionHover } : null),
    ...style,
  };
  const hover = interactive ? { onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false) } : null;
  if (href) return <Link href={href} onClick={onClick} className={className} style={s} {...hover}>{content}</Link>;
  if (onClick) return <button type="button" onClick={onClick} className={className} style={s} {...hover}>{content}</button>;
  return <div className={className} style={s}>{content}</div>;
}

export const ListRow = withSupported(ListRowBase, { acceptsChildren: false });
