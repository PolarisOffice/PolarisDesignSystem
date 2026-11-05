'use client';

import { useEffect, useState } from 'react';

import { color, font, motion, shadow, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { useLinkComponent } from '../../link.js';
import { MenuIcon } from '../../icons/index.js';
import { IconButton } from '../icon-button/index.js';
import { useMedia } from '../table/cell.js';
import { GNB_HEIGHT, NAV_MOBILE, useAppShell } from '../app-shell/context.js';

import type { CSSProperties } from 'react';
import type { GnbItem, GnbProps } from './types.js';

/**
 * PDS Figma `Component/Action → GNB` (2.0.0 신설, 2026-10-27 시안 A — PDS 가이드 사이트 상단 바).
 *
 * 높이 56 · 바탕 background-base · 하단 선 없음. 로고 왼쪽 · 메뉴 화면 가운데 · 도구 오른쪽 3칸
 * (1fr auto 1fr — 양쪽 폭이 달라도 메뉴가 가운데에서 흔들리지 않는다). 앱 이름은 Body1 16 · Bold,
 * 메뉴는 Body2 14 · Medium 이고(2026-10-27 62 → 58, 2026-11-03 58 → 56 4px 그리드, 앱 이름 18 → 16, 메뉴 16 → 14 — 전체가 커 보인다는 피드백)
 * 지금 화면은 진한 글자(label-normal), 나머지는 흐린 글자(label-alternative) — 밑줄·강조색 없이 밝기로만.
 * 960 이하는 메뉴를 숨기고 로고 옆 햄버거로 연다(AppShell 안이고 LNB 가 있으면 LNB 서랍).
 */
const PAD = `clamp(${spacing.sm}, 4vw, ${spacing.lg})`;

function MenuLink({ item, sheet }: { item: GnbItem; sheet?: boolean }) {
  const [hover, setHover] = useState(false);
  const Link = useLinkComponent();
  const on = item.active || hover;
  const s: CSSProperties = {
    display: sheet ? 'flex' : 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    ...(sheet ? { width: '100%', minHeight: 44, padding: '0 12px', borderRadius: 8 } : { padding: '0 10px' }),
    margin: 0,
    border: 'none',
    background: sheet && on ? color.fillNormal : 'transparent',
    fontFamily: font.family,
    fontSize: font.body2Size,
    fontWeight: 500,
    lineHeight: font.body2LineHeight,
    color: on ? color.labelNormal : color.labelAlternative,
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: `color ${motion.durationNormal} ${motion.easeInOut}, background-color ${motion.durationNormal} ${motion.easeInOut}`,
  };
  const common = { style: s, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false), 'aria-current': item.active ? ('page' as const) : undefined };
  return item.href ? (
    <Link href={item.href} onClick={item.onClick} {...common}>{item.label}</Link>
  ) : (
    <button type="button" onClick={item.onClick} {...common}>{item.label}</button>
  );
}

function GnbBase({ brand, items, actions, sticky = true, className, style }: GnbProps) {
  const shell = useAppShell();
  const ownMobile = useMedia(NAV_MOBILE);
  const mobile = shell?.mobile ?? ownMobile;
  const [sheet, setSheet] = useState(false); // LNB 가 없을 때 메뉴를 펼치는 시트
  const hasMenu = Boolean(items?.length);
  const showToggle = mobile && (hasMenu || Boolean(shell?.hasLnb));

  useEffect(() => {
    if (!mobile) setSheet(false);
  }, [mobile]);

  const toggle = () => (shell?.hasLnb ? shell.openNav() : setSheet((v) => !v));
  // 메뉴가 가운데에 설 때만 3칸 — 메뉴가 없거나(틀 2) 좁은 화면이면 로고와 도구 2칸(도구가 가운데로 오지 않게)
  const centered = hasMenu && !mobile;

  return (
    <header
      className={className}
      style={{ position: sticky ? 'sticky' : 'relative', top: 0, zIndex: 100, background: color.backgroundBase, fontFamily: font.family, ...style }}
    >
      <div style={{ boxSizing: 'border-box', display: 'grid', gridTemplateColumns: centered ? '1fr auto 1fr' : '1fr auto', alignItems: 'center', gap: spacing.sm, height: GNB_HEIGHT, padding: `0 ${PAD}` }}>
        {/* 앱 이름 글자는 Body1 16 · Bold 로 맞춘다 — brand 안에서 크기를 따로 주지 않는다 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing['2xs'], minWidth: 0, whiteSpace: 'nowrap', fontSize: font.body1Size, fontWeight: 700, lineHeight: font.body1LineHeight, color: color.labelNormal }}>
          {showToggle && (
            // 햄버거도 오른쪽 도구와 같은 테두리 없는 IconButton 32(2026-10-28 — 원형 테두리 제거)
            <IconButton size={32} aria-label="메뉴 열기" aria-expanded={shell?.hasLnb ? undefined : sheet} onClick={toggle} icon={<MenuIcon size={18} />} />
          )}
          {brand}
        </div>
        {centered && (
          <nav aria-label="주 메뉴" style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
            {items?.map((item, i) => <MenuLink key={i} item={item} />)}
          </nav>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'end', gap: spacing['2xs'] }}>{actions}</div>
      </div>
      {mobile && sheet && hasMenu && (
        <nav
          aria-label="주 메뉴"
          style={{ position: 'absolute', top: GNB_HEIGHT, left: 0, right: 0, display: 'flex', flexDirection: 'column', gap: 2, padding: `${spacing['2xs']} ${PAD} ${spacing.sm}`, background: color.backgroundBase, borderTop: `1px solid ${color.lineNeutral}`, boxShadow: shadow.md }}
        >
          {items?.map((item, i) => (
            <MenuLink key={i} sheet item={{ ...item, onClick: (e) => { item.onClick?.(e); setSheet(false); } }} />
          ))}
        </nav>
      )}
    </header>
  );
}

export const Gnb = withSupported(GnbBase, { acceptsChildren: false });
