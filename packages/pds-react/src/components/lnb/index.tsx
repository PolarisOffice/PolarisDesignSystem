'use client';

import { useState } from 'react';

import { color, font, motion, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { useLinkComponent } from '../../link.js';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons/index.js';
import { Tooltip } from '../tooltip/index.js';
import { useAppShell } from '../app-shell/context.js';

import type { CSSProperties, MouseEvent } from 'react';
import type { LnbItem, LnbProps, LnbVariant } from './types.js';

/**
 * PDS Figma `Component/Action → LNB` (2.0.0 신설, 2026-10-27 시안 A·B·C 셋 다).
 *
 * - text(A): 폭 240 · 구분선 없음. 흐린 묶음 이름(12) 아래 글자 항목(13), 묶음 안 항목은 24 들여쓴다
 * - icon(B): 폭 240 · 오른쪽 선. 항목 높이 40 · 아이콘 16 + 글자 13
 * 2026-11-03 검토: 두 모양 폭을 240 으로 맞추고, 아이콘 20 → 18(Icon 크기 체계, 2026-11-19 Icon B안에서 16), 들여쓰기 22 · 패딩 9 를 spacing 단계(24 · 10)로.
 * 항목 글자는 모양과 상관없이 Body3 13(2026-10-27 icon 14 → 13), 묶음 이름은 Caption1 12.
 * - icon + collapsed(C): 폭 64 레일 · 아이콘만, 올리면 이름이 말풍선(Tooltip right)
 * 지금 화면은 회색 면(fill-normal) + Medium(500) — 가이드 사이트의 600 을 PDS 굵기로 맞춘 값(2026-10-27).
 * 올렸을 때도 같은 면이 페이드로 켜진다. AppShell 서랍 안에서는 접힌 레일도 펼쳐 그린다.
 */
const WIDTH = { text: 240, icon: 240, rail: 64 } as const;

function ItemLink({ item, variant, rail, nested, onPick }: { item: LnbItem; variant: LnbVariant; rail: boolean; nested: boolean; onPick: () => void }) {
  const [hover, setHover] = useState(false);
  const Link = useLinkComponent();
  const on = item.active || hover;
  const icon = variant === 'icon';
  const s: CSSProperties = {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: spacing['10'],
    width: rail ? 40 : '100%',
    margin: 0,
    border: 'none',
    borderRadius: 8,
    background: on ? color.fillNormal : 'transparent',
    fontFamily: font.family,
    fontSize: font.body3Size,
    fontWeight: item.active ? 500 : 400,
    lineHeight: font.body3LineHeight,
    color: on ? color.labelNormal : color.labelNeutral,
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: `background-color ${motion.durationNormal} ${motion.easeInOut}, color ${motion.durationNormal} ${motion.easeInOut}`,
    ...(rail
      ? { height: 40, justifyContent: 'center', padding: 0 }
      : icon
        ? { height: 40, padding: '0 12px' }
        : { height: 40, padding: `0 ${spacing['10']} 0 ${nested ? spacing.lg : spacing['10']}` }),
  };
  const glyph = icon && item.icon && (
    <span aria-hidden style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 16, height: 16, fontSize: 16, color: on ? color.labelNormal : color.labelAlternative }}>
      {item.icon}
    </span>
  );
  const props = {
    style: s,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: (e: MouseEvent<HTMLElement>) => {
      item.onClick?.(e);
      onPick();
    },
    'aria-current': item.active ? ('page' as const) : undefined,
    // 레일은 글자가 없다 — 이름을 접근성 이름으로
    ...(rail && typeof item.label === 'string' ? { 'aria-label': item.label } : null),
  };
  const body = (
    <>
      {glyph}
      {!rail && <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>}
    </>
  );
  const el = item.href ? <Link href={item.href} {...props}>{body}</Link> : <button type="button" {...props}>{body}</button>;
  return rail ? (
    <Tooltip content={item.label} placement="right" portal>
      {el}
    </Tooltip>
  ) : (
    el
  );
}

function LnbBase({ sections, variant = 'text', collapsed = false, onCollapsedChange, 'aria-label': label = '메뉴', className, style }: LnbProps) {
  const shell = useAppShell();
  const inDrawer = Boolean(shell?.inDrawer);
  const rail = variant === 'icon' && collapsed && !inDrawer;
  const width = inDrawer ? '100%' : rail ? WIDTH.rail : WIDTH[variant];
  return (
    <nav
      aria-label={label}
      className={className}
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        width,
        height: '100%',
        flexShrink: 0,
        overflowY: 'auto',
        padding: `${spacing.lg} ${variant === 'icon' ? '12px' : spacing.sm}`,
        background: color.backgroundBase,
        fontFamily: font.family,
        ...(variant === 'icon' && !inDrawer ? { borderRight: `1px solid ${color.lineNeutral}` } : null),
        ...(rail ? { alignItems: 'center' } : null),
        ...style,
      }}
    >
      {sections.map((sec, si) => (
        <div key={si} style={{ marginTop: si ? 20 : 0, width: rail ? 'auto' : '100%' }}>
          {sec.label && !rail && (
            <div style={{ padding: `0 ${variant === 'icon' ? 12 : 10}px`, marginBottom: variant === 'icon' ? 6 : 4, fontSize: font.caption1Size, fontWeight: 500, lineHeight: font.caption1LineHeight, color: color.labelAssistive }}>
              {sec.label}
            </div>
          )}
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: rail ? 4 : 2 }}>
            {sec.items.map((item, i) => (
              // 앱 · 문서의 전역 목록 스타일(li 여백 · 글머리)이 항목 간격을 바꾸지 않게 직접 0
              <li key={i} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                <ItemLink item={item} variant={variant} rail={rail} nested={variant === 'text' && Boolean(sec.label)} onPick={() => shell?.closeNav()} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {onCollapsedChange && variant === 'icon' && !inDrawer && (
        <button
          type="button"
          aria-label={collapsed ? '메뉴 펼치기' : '메뉴 접기'}
          onClick={() => onCollapsedChange(!collapsed)}
          style={{ marginTop: 'auto', alignSelf: rail ? 'center' : 'flex-end', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, padding: 0, border: `1px solid ${color.lineNeutral}`, borderRadius: 999, background: 'transparent', color: color.labelNeutral, cursor: 'pointer' }}
        >
          {collapsed ? <ChevronRightIcon size={16} /> : <ChevronLeftIcon size={16} />}
        </button>
      )}
    </nav>
  );
}

export const Lnb = withSupported(LnbBase, { variant: ['text', 'icon'], acceptsChildren: false });
