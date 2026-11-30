'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFormFieldControl } from '../form-field/context.js';

import { color, controlRadius, font, radius } from '../../tokens.js';
import { useMedia } from '../table/cell.js';
import { withSupported } from '../../supported.js';
import { Menu, MenuItem } from '../menu/index.js';

import type { CSSProperties } from 'react';
import type { SelectProps, SelectSize } from './types.js';

/**
 * PDS docs/components/select.md + Figma `Component/Overlay → DropdownList` 실측.
 *
 * 피그마 DropdownList Size 52·48·40·32·28 실측. InputField 와 같은 5단계 — 같은 높이의 Button 과 한 줄에 선다.
 * 모서리는 높이로 정한다(controlRadius — Button · InputField 와 한 규칙): 52·48 은 12, 40·32 는 8, 28 은 6.
 * 왼쪽 여백은 InputField 와 같다(52·48 16 — 2.0.0 에서 52 의 12 를 16 으로, md 12·sm 10·xs 8),
 * 오른쪽은 화살표 상자가 여백을 품어 8 그대로다.
 * 높이는 height 로 고정하고, padY 는 (높이 - 보더 2 - 줄 높이) / 2 로 맞춘 값이다.
 */
const SIZES: Record<SelectSize, { height: number; padY: number; padLeft: number; font: string; chevron: number }> = {
  xl: { height: 52, padY: 14, padLeft: 16, font: font.body2Size, chevron: 24 },
  lg: { height: 48, padY: 12.5, padLeft: 16, font: font.body2Size, chevron: 20 },
  md: { height: 40, padY: 8.5, padLeft: 12, font: font.body2Size, chevron: 16 },
  sm: { height: 32, padY: 4.5, padLeft: 10, font: font.body2Size, chevron: 16 },
  // 13px·lh1.5 ≈ 19.5 — 근사값이라도 height 가 28 을 지킨다
  xs: { height: 28, padY: 3.25, padLeft: 8, font: font.body3Size, chevron: 14 },
};

const PAD_RIGHT = 8;
const MENU_OFFSET = 4; // 트리거 하단에서 띄우는 거리
/** 아래 공간이 이보다 좁고 위가 더 넓으면 위로 연다 — Menu 최대 높이(228) + 여유 */
const FLIP_SPACE = 240;

function Chevron({ size, open }: { size: number; open: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
        transform: open ? 'rotate(180deg)' : undefined,
        transition: 'transform 120ms ease-out',
      }}
    >
      {/* Figma Icon chevron-down 24 그림을 상자 크기로 줄인다 — 선도 같이 줄어 24 1.5 · 20 1.25 · 16 1 · 14 0.875 */}
      <svg width={size} height={size} viewBox="0 0 24 24" focusable="false">
        <path d="M6 9L12 15L18 9" stroke={color.labelNeutral} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </span>
  );
}

/**
 * PDS Select.
 *
 * 옵션이 5개 이상일 때 쓴다 — 2~4개면 Segment Control 이 낫다.
 * 메뉴는 Context & Menu Item 을 그대로 쓰고, 트리거와 같은 너비로 연다.
 */
function SelectBase({
  options,
  value,
  onChange,
  placeholder = 'TitleText',
  size: sizeProp, // 기본 40(2.0 — 1.x 는 lg 48), 767 이하는 lg 48. InputField · Button 기본과 같다
  disabled = false,
  width = '100%',
  id,
  className,
  invalid = false,
  'aria-describedby': describedBy,
  'aria-label': ariaLabel,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  // FormField 안이면 그 id·문구·오류를 받는다(자기 prop 이 있으면 그게 이긴다)
  const formField = useFormFieldControl();
  const isInvalid = invalid || Boolean(formField?.invalid);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // 목록은 body 로 띄워 트리거 좌표에 붙인다(fixed) — 부모의 overflow:hidden(팝업 본문 · 카드)에 잘리지 않게
  const [rect, setRect] = useState<DOMRect | null>(null);
  const autoId = useId();
  const triggerId = id ?? formField?.id;
  const listId = `${triggerId ?? autoId}-list`;

  const mobile = useMedia('(max-width: 767px)');
  const size = sizeProp ?? (mobile ? 'lg' : 'md');
  const s = SIZES[size] ?? SIZES.lg;
  const selected = options.find((o) => o.value === value);

  // 열린 동안 트리거 위치를 따라간다 — 스크롤(안쪽 스크롤 영역 포함)·창 크기 변경
  useLayoutEffect(() => {
    if (!open) {
      setRect(null);
      return;
    }
    const update = () => setRect(rootRef.current?.getBoundingClientRect() ?? null);
    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open]);

  // 바깥을 누르면 닫는다 — 목록은 body 에 있으므로 트리거와 목록 둘 다 안쪽으로 친다
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!rootRef.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const trigger: CSSProperties = {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    width: '100%',
    height: s.height,
    padding: `${s.padY}px ${PAD_RIGHT}px ${s.padY}px ${s.padLeft}px`,
    borderRadius: controlRadius(s.height),
    // 열린 동안은 accent 로 — Figma Variant2
    // 오류(invalid)가 열림보다 앞선다 — 고칠 곳을 먼저 알린다
    border: `1px solid ${isInvalid ? color.stateError : open ? color.accentNormal : color.lineNeutral}`,
    background: color.backgroundBase,
    fontFamily: font.family,
    fontSize: s.font,
    fontWeight: 400,
    lineHeight: 1.5,
    // 값이 없으면 assistive, 있으면 본문 색
    color: selected ? color.labelNormal : color.labelAssistive,
    cursor: 'pointer',
    textAlign: 'left',
    // disabled 는 텍스트·아이콘만 흐리게 한다(테두리는 유지)
    ...(disabled ? { cursor: 'not-allowed', opacity: 0.4 } : null),
  };

  return (
    <div ref={rootRef} className={className} style={{ position: 'relative', width }}>
      <button
        type="button"
        id={triggerId}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy ?? formField?.describedBy}
        aria-required={formField?.required || undefined}
        aria-label={ariaLabel}
        style={trigger}
      >
        <span style={{ flex: '1 0 0', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {selected ? selected.label : placeholder}
        </span>
        <Chevron size={s.chevron} open={open} />
      </button>

      {open && rect && createPortal(
        <div
          ref={menuRef}
          id={listId}
          style={{
            position: 'fixed',
            left: rect.left,
            width: rect.width,
            zIndex: 1000,
            ...(window.innerHeight - rect.bottom < FLIP_SPACE && rect.top > window.innerHeight - rect.bottom
              ? { bottom: window.innerHeight - rect.top + MENU_OFFSET }
              : { top: rect.bottom + MENU_OFFSET }),
          }}
        >
          <Menu>
            {options.map((o) => (
              <MenuItem
                key={o.value}
                label={o.label}
                selected={o.value === value}
                disabled={o.disabled}
                onClick={() => {
                  onChange?.(o.value);
                  setOpen(false);
                }}
              />
            ))}
          </Menu>
        </div>,
        document.body,
      )}
    </div>
  );
}

export const Select = withSupported(SelectBase, {
  size: Object.keys(SIZES),
  acceptsChildren: false,
});
