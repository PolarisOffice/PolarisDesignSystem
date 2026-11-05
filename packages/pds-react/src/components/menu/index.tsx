'use client';

import { Children, isValidElement, useState } from 'react';

import { color, font, shadow, motion, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties, ReactNode } from 'react';
import type { MenuItemProps, MenuProps } from './types.js';

/**
 * PDS docs/components/context-menu.md + Figma `Component/Overlay → MenuItem`·
 * `ContextMenu` 실측.
 *
 * 값의 출처: 치수·색은 디자인이 정본이고, md 산문은 사용 규칙을 준다.
 */
const ITEM_H = 28;
const ITEM_PAD = spacing['6'];
const ITEM_GAP = 8;
const ITEM_RADIUS = 6;
const ICON = 18;

const MENU_PAD = 4;
const MENU_GAP = 4;
const MENU_RADIUS = 8;
/**
 * 초과 시 스크롤. md 산문은 220 이지만 그건 **콘텐츠** 높이(7×28 + 6×4)고,
 * Figma 프레임(2674:535 등 4변형 전부)은 패딩 2×4 를 포함한 228 이다.
 * border-box 에 220 을 걸면 7번째 아이템이 8px 잘려 스크롤바가 생긴다.
 */
const MENU_MAX_H = 228;

/**
 * 설명 항목(icon + description) — 2026-10-29 시안(피그마 MenuItem Type=Description).
 * 제목 줄 21(14×1.5) + 사이 2 + 설명 줄 19.5 + 위아래 8 → 설명 한 줄이면 59.
 * 항목 모서리 8 + 판 안쪽 4 = 판 모서리 12 (안쪽 모서리 + 여백 = 바깥 모서리).
 */
const RICH_PAD_Y = 8;
const RICH_PAD_X = 12;
const RICH_GAP = 12;
const RICH_RADIUS = 8;
const RICH_TITLE_LINE = 21;
const RICH_MENU_RADIUS = 12;
/** 한 줄 메뉴와 같은 "7개까지 보이고 그 뒤는 스크롤" 규칙 — 7×59 + 6×4 + 2×4 */
const RICH_MENU_MAX_H = 445;

/**
 * 선택 바탕·글자 색은 제품이 바꿔 쓸 수 있다(2026-10-29 결정 — 기본은 회색 바탕).
 * 인라인 스타일이라 className 으로는 덮을 수 없어서 CSS 변수 자리를 열어 둔다.
 */
const SELECTED_BG = `var(--pds-menu-selected-bg, ${color.interactionPressed})`;
const SELECTED_COLOR = `var(--pds-menu-selected-color, ${color.labelNormal})`;

const itemBase: CSSProperties = {
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  gap: ITEM_GAP,
  width: '100%',
  height: ITEM_H,
  padding: ITEM_PAD,
  borderRadius: ITEM_RADIUS,
  border: 'none',
  fontFamily: font.family,
  fontSize: font.body3Size,
  lineHeight: 1.5,
  textAlign: 'left',
  cursor: 'pointer',
};

/** 좌측 체크 — 선택 표시. 자리는 항상 차지해 목록 정렬이 흔들리지 않게 한다 */
function CheckSlot({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: ICON, height: ICON, flexShrink: 0 }}
    >
      {on && (
        <svg width="9" height="6" viewBox="0 0 9 6" focusable="false">
          <path
            d="M1 3L3.4 5.2L8 1"
            stroke={color.labelNormal}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )}
    </span>
  );
}

/** 우측 화살표 — 하위 메뉴. 설명 항목에서는 제목 줄 높이(21)에 맞춘다 */
function SubmenuArrow({ rich = false }: { rich?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: ICON, height: rich ? RICH_TITLE_LINE : ICON, flexShrink: 0 }}
    >
      <svg width="6" height="12" viewBox="0 0 6 12" focusable="false">
        <path d="M1 1L5 6L1 11" stroke={color.labelNeutral} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

/** 왼쪽 아이콘 자리 — 18 폭. 이모지는 글자라 16 크기 · 줄높이 1 로 맞춘다 */
function IconSlot({ icon, rich }: { icon: ReactNode; rich: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: ICON,
        height: rich ? RICH_TITLE_LINE : ICON,
        flexShrink: 0,
        fontSize: 16,
        lineHeight: 1,
        color: color.labelNeutral,
      }}
    >
      {icon}
    </span>
  );
}

/**
 * PDS Menu Item.
 *
 * 폭은 부모를 채운다 — 고정 px 를 주지 않는 것이 규칙이다. 아이템 안에 복잡한
 * UI 를 넣지 않고, 한 메뉴에 10개 이상이면 그룹을 나눈다.
 */
function MenuItemBase({
  label,
  children,
  icon,
  description,
  selected = false,
  disabled = false,
  hideCheck = false,
  hasSubmenu = false,
  onClick,
}: MenuItemProps) {
  const [hover, setHover] = useState(false);

  const bg = selected
    ? SELECTED_BG
    : hover && !disabled
      ? color.interactionHover
      : color.backgroundBase;

  if (description != null) {
    return (
      <button
        type="button"
        role="menuitem"
        aria-checked={selected}
        disabled={disabled}
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...itemBase,
          alignItems: 'flex-start',
          gap: RICH_GAP,
          height: 'auto',
          padding: `${RICH_PAD_Y}px ${RICH_PAD_X}px`,
          borderRadius: RICH_RADIUS,
          background: bg,
          transition: `background-color ${motion.durationInstant} ${motion.easeOut}`,
          ...(disabled ? { opacity: 0.4, cursor: 'not-allowed' } : null),
        }}
      >
        {icon != null && <IconSlot icon={icon} rich />}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: '1 0 0', minWidth: 0 }}>
          <span
            style={{
              fontSize: font.body2Size,
              lineHeight: `${RICH_TITLE_LINE}px`,
              fontWeight: 500,
              color: selected ? SELECTED_COLOR : color.labelNormal,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {label ?? children}
          </span>
          <span
            style={{
              fontSize: font.body3Size,
              lineHeight: 1.5,
              color: color.labelAlternative,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {description}
          </span>
        </span>
        {hasSubmenu && <SubmenuArrow rich />}
      </button>
    );
  }

  return (
    <button
      type="button"
      role="menuitem"
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...itemBase,
        background: bg,
        // hover 배경이 즉시 튀지 않게
        transition: `background-color ${motion.durationInstant} ${motion.easeOut}`,
        fontWeight: selected ? 500 : 400,
        color: selected ? SELECTED_COLOR : color.labelNeutral,
        ...(disabled ? { opacity: 0.4, cursor: 'not-allowed' } : null),
      }}
    >
      {icon != null ? <IconSlot icon={icon} rich={false} /> : !hideCheck && <CheckSlot on={selected} />}
      <span style={{ flex: '1 0 0', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {label ?? children}
      </span>
      {hasSubmenu && <SubmenuArrow />}
    </button>
  );
}

/**
 * PDS Context Menu.
 *
 * MenuItem 을 담는 컨테이너. 220px 을 넘으면 스크롤한다.
 */
function MenuBase({ children, width = '100%', maxHeight, className }: MenuProps) {
  // ponytail: Fragment 안에 감싼 항목은 못 본다(Children.toArray 는 배열만 편다). 그럴 일이 생기면 Menu prop 으로
  const rich = Children.toArray(children).some(
    (c) => isValidElement<MenuItemProps>(c) && c.props.description != null,
  );
  return (
    <div
      className={className}
      role="menu"
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: MENU_GAP,
        width,
        maxHeight: maxHeight ?? (rich ? RICH_MENU_MAX_H : MENU_MAX_H),
        overflowY: 'auto',
        padding: MENU_PAD,
        borderRadius: rich ? RICH_MENU_RADIUS : MENU_RADIUS,
        background: color.backgroundBase,
        // 보더 금지(2026-08-25 피드백 — 스트로크 두른 메뉴가 싫다는 강한 요청으로 회귀).
        // 배경(layerSurface, 페이지보다 한 단 밝음)과 그림자만으로 분리 — Toast(최상위 티어)
        // 와 같은 급의 그림자를 쓴다.
        boxShadow: shadow.xl,
      }}
    >
      {children}
    </div>
  );
}

export const MenuItem = withSupported(MenuItemBase, { acceptsChildren: false });
export const Menu = MenuBase;

/** 항목 그룹을 가르는 선 — 한 메뉴에 10개가 넘으면 그룹을 나눈다 */
export function MenuDivider() {
  return (
    <div
      role="separator"
      style={{ height: 1, margin: '4px 0', background: color.lineNeutral, flexShrink: 0 }}
    />
  );
}
