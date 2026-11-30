'use client';

import { useState } from 'react';

import { color, font, motion, radius, shadow } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { useLinkComponent } from '../../link.js';
import { PillBadge } from '../pill-badge/index.js';

import type { CSSProperties, FocusEvent } from 'react';
import type { CardProps } from './types.js';

/**
 * PDS Figma `Component/Contents → Card`(2.0.0 신설, 시안 보드 2026-10-29).
 *
 * 정보 한 묶음을 담는 면. 겉모양(테두리 line-neutral 1px · 모서리 12 · 안쪽 여백 20)만 정하고
 * (제목 Body2 14 · Bold, 설명 Body3 13 — 2026-10-29 예시 화면 비교로 16·14 에서 낮췄다)
 * 안은 다른 컴포넌트로 채운다. 자리: 미디어 · 제목(+배지) · 설명 · 오른쪽 동작 · 내용 · 바닥.
 * 상태는 누르는·고르는 카드에만 있다 — 올림(선 line-normal + shadow-sm) · 고름(선 accent 1px + 체크) · 쓸 수 없음.
 * 키보드 포커스는 고름과 같은 선으로 보인다(별도 포커스 링 없음 — 2026-10-29 디자인 결정).
 */
const PAD = 20;

/** 체크 네모 — Checkbox 와 같은 값(md 21 · radius-xs, sm 16 · radius-xxs, 테두리 2 line-normal, 획 체크) */
/** 새 항목 표시 — 2.1.0 부터 PillBadge xs(빨강 N 동그라미, 구 NewBadge sm 네모). 'N' 만으로 뜻이 안 읽혀 이름을 붙인다 */
function NewMark() {
  return (
    <span role="img" aria-label="새 항목" style={{ display: 'inline-flex' }}>
      <PillBadge size="xs">N</PillBadge>
    </span>
  );
}

function CheckBox({ size, checked }: { size: 'md' | 'sm'; checked: boolean }) {
  const box = size === 'md' ? 21 : 16;
  const k = box / 21;
  return (
    <span
      aria-hidden="true"
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: box,
        height: box,
        borderRadius: size === 'md' ? radius.xs : radius.xxs,
        ...(checked ? { background: color.accentNormal } : { border: `2px solid ${color.lineNormal}`, background: color.backgroundBase }),
      }}
    >
      {checked && (
        <svg width={11 * k} height={8 * k} viewBox="0 0 11 8" focusable="false">
          <path d="M1 4L4.1 7L10 1" stroke={color.staticWhite} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )}
    </span>
  );
}

function CardBase({
  title,
  description,
  badge,
  isNew = false,
  media,
  mediaHeight = 160,
  action,
  footer,
  children,
  flush = false,
  onClick,
  href,
  selected,
  disabled = false,
  className,
  style,
}: CardProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const Link = useLinkComponent();
  const selectable = selected !== undefined;
  const interactive = !disabled && Boolean(onClick || href || selectable);
  const hasMedia = media != null;
  const titleBadge = !hasMedia && isNew ? <NewMark /> : badge;
  const hasHeader = title != null || description != null || titleBadge != null || action != null || (selectable && !hasMedia);
  const hasBody = children != null;

  if (process.env.NODE_ENV !== 'production') {
    if (action != null && Boolean(onClick || href || selectable)) {
      console.warn('[pds] Card: 카드 전체가 눌리는 카드에는 action 을 두지 않습니다(버튼 안에 버튼). action 을 빼거나 onClick·href·selected 를 빼세요.');
    }
    if (!hasMedia && isNew && badge != null) {
      console.warn('[pds] Card: 미디어가 없는 카드의 제목 옆 배지는 하나입니다. isNew 를 주면 badge 는 보이지 않습니다.');
    }
  }

  const accent = interactive && (selected || focused);
  const root: CSSProperties = {
    boxSizing: 'border-box',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    margin: 0,
    padding: 0,
    overflow: 'hidden',
    border: `1px solid ${accent || (disabled && selected) ? color.accentNormal : interactive && hovered ? color.lineNormal : color.lineNeutral}`,
    borderRadius: radius.md,
    background: disabled ? color.fillNeutral : color.backgroundBase,
    boxShadow: interactive && hovered && !selected ? shadow.sm : 'none',
    color: color.labelNormal,
    fontFamily: font.family,
    fontSize: font.body2Size,
    lineHeight: font.body2LineHeight,
    textAlign: 'left',
    textDecoration: 'none',
    outline: 'none',
    ...(interactive ? { cursor: 'pointer', transition: `border-color ${motion.durationFast} ${motion.easeOut}, box-shadow ${motion.durationFast} ${motion.easeOut}` } : null),
    ...(disabled && (onClick || href || selectable) ? { cursor: 'not-allowed' } : null),
    ...style,
  };
  const dim: CSSProperties | null = disabled ? { opacity: 0.45 } : null;

  const content = (
    <>
      {hasMedia && (
        <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: mediaHeight, flexShrink: 0, overflow: 'hidden', background: color.fillNormal, ...dim }}>
          {media}
          {selectable && selected && (
            <span style={{ position: 'absolute', top: 12, left: 12, display: 'flex' }}>
              <CheckBox size="md" checked />
            </span>
          )}
          {isNew && (
            <span style={{ position: 'absolute', top: 12, right: 12, display: 'flex' }}>
              <NewMark />
            </span>
          )}
        </span>
      )}
      {hasHeader && (
        <span style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: PAD, ...dim }}>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 auto', minWidth: 0 }}>
            {(title != null || titleBadge != null) && (
              // 제목 줄은 최소 24 — 오른쪽 자리(동작·체크, 24)와 가운데가 맞는다
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, minHeight: 24 }}>
                {title != null && (
                  <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: font.body2Size, lineHeight: font.body2LineHeight, fontWeight: 700 }}>
                    {title}
                  </span>
                )}
                {titleBadge}
              </span>
            )}
            {description != null && <span style={{ fontSize: font.body3Size, lineHeight: font.body3LineHeight, color: color.labelAlternative }}>{description}</span>}
          </span>
          {selectable && !hasMedia ? (
            // 미디어가 없는 고르는 카드 — 체크는 오른쪽 위(제목 줄 끝). 고르기 전에도 빈 칸으로 보인다
            <span style={{ display: 'flex', alignItems: 'center', height: 24, flexShrink: 0 }}>
              <CheckBox size="sm" checked={Boolean(selected)} />
            </span>
          ) : (
            action != null && (
              // 제목 줄(24) 가운데에 맞춘다 — 28 버튼이면 위아래로 2씩 넘친다
              <span style={{ display: 'flex', alignItems: 'center', height: 24, flexShrink: 0 }}>{action}</span>
            )
          )}
        </span>
      )}
      {hasBody && (
        <span
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: flush ? (hasHeader ? '0 0 8px' : '8px 0') : hasHeader ? `0 ${PAD}px ${PAD}px` : PAD,
            // flush 안 ListRow 가 카드 제목(안쪽 20)과 같은 선에서 시작하게 좌우 여백을 넘긴다
            ...(flush ? ({ '--pds-list-row-pad-x': `${PAD}px` } as CSSProperties) : null),
            ...dim,
          }}
        >
          {children}
        </span>
      )}
      {footer != null && (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginTop: 'auto',
            padding: `12px ${PAD}px`,
            borderTop: `1px solid ${color.lineNeutral}`,
            fontSize: font.body3Size,
            lineHeight: font.body3LineHeight,
            color: color.labelAssistive,
            ...dim,
          }}
        >
          {footer}
        </span>
      )}
    </>
  );

  const events = interactive
    ? {
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onFocus: (e: FocusEvent<HTMLElement>) => setFocused(e.currentTarget.matches(':focus-visible')),
        onBlur: () => setFocused(false),
      }
    : null;

  if (href && !disabled) return <Link href={href} onClick={onClick} className={className} style={root} {...events}>{content}</Link>;
  if (onClick || selectable) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} aria-pressed={selectable ? Boolean(selected) : undefined} className={className} style={{ ...root, width: '100%' }} {...events}>
        {content}
      </button>
    );
  }
  return <div className={className} style={root}>{content}</div>;
}

export const Card = withSupported(CardBase, { acceptsChildren: true });
