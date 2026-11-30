'use client';

import { useEffect, useRef, useState } from 'react';

import { color, font, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { MoreIcon } from '../../icons/index.js';
import { ActionBarContext } from '../action-bar/context.js';
import { Button } from '../button/index.js';
import { IconButton } from '../icon-button/index.js';
import { Menu, MenuItem } from '../menu/index.js';
import { useMedia } from '../table/cell.js';

import type { PageHeaderLevel, PageHeaderMoreAction, PageHeaderProps } from './types.js';

/**
 * PDS Figma `Component/Contents → Page Header` (2026-10-26 신설, 피그마 초안 3973:4376 승격 — 토스 Top 참고).
 *
 * 글 묶음(제목 + 설명, 사이 8) 과 버튼 자리(사이 8) 를 한 줄에 두고 그 사이는 24, 버튼은 아래쪽 정렬.
 * 아래 콘텐츠와의 간격은 레이아웃(Stack)이 정한다.
 *
 * 좁은 화면(767 이하, ActionBar 와 같은 지점)에서는 버튼 줄을 제목 아래로 내리지 않는다(2026-10-30 결정 — 피그마 C안).
 * 제목 줄 오른쪽에 주 버튼(actions)과 더보기(⋯)를 두고, 보조 동작(moreActions)은 더보기 메뉴로 접는다.
 * Shopify Polaris · GitHub Primer · Apple 이 쓰는 방식이다. 설명은 그 아래 한 줄.
 *
 * 버튼 크기는 PageHeader 가 정한다 — page 40 · section 32, 좁은 화면은 둘 다 32(2026-10-30 — 모바일 제목 줄에 40 은 크다).
 * ActionBar 처럼 size 를 안 준 Button 이 받는다(ActionBarContext 를 '버튼 기본 크기를 정하는 자리' 로 같이 쓴다). size 를 주면 그게 이긴다.
 */
const TITLE: Record<PageHeaderLevel, { size: string; lineHeight: string; tag: 'h1' | 'h2'; button: 40 | 32 }> = {
  page: { size: font.heading2Size, lineHeight: font.heading2LineHeight, tag: 'h1', button: 40 },
  section: { size: font.heading3Size, lineHeight: font.heading3LineHeight, tag: 'h2', button: 32 },
};

const MOBILE = '(max-width: 767px)';
/** 더보기 메뉴 폭 — 아이콘 + 짧은 이름이 들어가는 너비 */
const MORE_MENU_W = 176;
/** 좁은 화면의 버튼 높이 — 더보기(IconButton 32)와 같은 줄 */
const NARROW_BUTTON = 32;

/** 좁은 화면의 더보기(⋯) — 누르면 바로 아래 오른쪽 끝에 맞춰 메뉴를 연다. 바깥을 누르거나 Esc 면 닫힌다 */
function MoreMenu({ items }: { items: PageHeaderMoreAction[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-flex' }}>
      <IconButton
        size={32}
        aria-label="더보기"
        aria-haspopup="menu"
        aria-expanded={open}
        icon={<MoreIcon />}
        onClick={() => setOpen((v) => !v)}
      />
      {open && (
        <div style={{ position: 'absolute', top: 'calc(100% + 4px)', right: 0, zIndex: 20 }}>
          <Menu width={MORE_MENU_W}>
            {items.map((a) => (
              <MenuItem
                key={a.label}
                icon={a.icon}
                // 고르는 메뉴가 아니라 동작 메뉴 — 아이콘이 없을 때 체크 자리를 비워 두면 글자가 들여 써진다
                hideCheck
                label={a.label}
                onClick={() => {
                  setOpen(false);
                  a.onClick?.();
                }}
              />
            ))}
          </Menu>
        </div>
      )}
    </div>
  );
}

function PageHeaderBase({ title, description, actions, moreActions, level = 'page', as, className, style }: PageHeaderProps) {
  const t = TITLE[level] ?? TITLE.page;
  const Heading = as ?? t.tag;
  const narrow = useMedia(MOBILE);
  const hasMore = !!moreActions?.length;
  const buttonSize = narrow ? NARROW_BUTTON : t.button;

  const heading = (
    <Heading
      style={{
        margin: 0,
        fontFamily: font.family,
        fontSize: t.size,
        fontWeight: 700,
        lineHeight: t.lineHeight,
        color: color.labelNormal,
      }}
    >
      {title}
    </Heading>
  );
  const desc = description && (
    <p
      style={{
        margin: 0,
        fontFamily: font.family,
        fontSize: font.body2Size,
        lineHeight: font.body2LineHeight,
        color: color.labelAlternative,
      }}
    >
      {description}
    </p>
  );
  // 보조 → 주요 순서. 좁은 화면은 주 버튼 뒤 맨 끝에 더보기
  const buttons = (actions || hasMore) && (
    <ActionBarContext.Provider value={{ size: buttonSize, fill: false }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: spacing['2xs'], flexShrink: 0 }}>
        {hasMore &&
          !narrow &&
          moreActions!.map((a) => (
            <Button key={a.label} variant="default" leftIcon={a.icon} onClick={a.onClick}>
              {a.label}
            </Button>
          ))}
        {actions}
        {hasMore && narrow && <MoreMenu items={moreActions!} />}
      </div>
    </ActionBarContext.Provider>
  );

  if (narrow) {
    return (
      <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: spacing['2xs'], ...style }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.xs }}>
          <div style={{ flex: '1 1 auto', minWidth: 0 }}>{heading}</div>
          {buttons}
        </div>
        {desc}
      </div>
    );
  }

  return (
    <div className={className} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: spacing.lg, ...style }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing['2xs'], flex: '1 1 320px', minWidth: 0 }}>
        {heading}
        {desc}
      </div>
      {buttons}
    </div>
  );
}

export const PageHeader = withSupported(PageHeaderBase, { level: ['page', 'section'], acceptsChildren: false });
