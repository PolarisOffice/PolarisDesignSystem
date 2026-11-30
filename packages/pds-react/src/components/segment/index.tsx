'use client';

import { useEffect, useRef, useState } from 'react';

import { color, font, motion, shadow } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { joinIds, useFormFieldControl } from '../form-field/context.js';
import { useMedia } from '../table/cell.js';

import type { CSSProperties, ReactNode } from 'react';
import type { SegmentControlProps, SegmentSize } from './types.js';

/**
 * PDS Figma `Component/Action → SegmentControl` 실측.
 *
 * 같은 화면의 즉시 필터·뷰 전환 전용이고 항상 단일 선택이다. 페이지가
 * 이동하면 Tabs 를 쓴다.
 *
 * FormField 안이면 폼 값 고르기로 본다(2.1.0) — 변형을 안 적으면 outlined(피그마 Secondary), 역할은 radiogroup,
 * 제목·도움말·필수·오류를 컨텍스트로 받는다. 폼 밖 기본은 그대로 pill(카테고리 고르기).
 */
/**
 * 크기 사다리 — Button · InputField · Select 와 같은 전체 높이 48 · 40 · 32(2.0.0). 옆 컨트롤과 같은 size 를
 * 주면 높이가 맞는다. 기본은 md(40) — 데스크톱 화면 규칙(폼 md · Page Header 버튼 40)과 같은 높이. 767 이하는 lg(48, 2.1.0).
 *
 * 캡슐형(pill)은 틀이 없어 칸 높이가 곧 전체 높이다. 높이를 고정해 sm 이 37 같은 어중간한 값이 되지 않게 한다
 * (1.2 까지는 여백 8 + 줄높이로 md 40 · sm 37).
 */
const PILL: Record<SegmentSize, { height: number; pad: string; font: string; count: string }> = {
  lg: { height: 48, pad: '0 20px', font: font.body1Size, count: font.body3Size },
  md: { height: 40, pad: '0 16px', font: font.body1Size, count: font.body3Size },
  sm: { height: 32, pad: '0 14px', font: font.body2Size, count: font.caption1Size },
};
/**
 * 상자형 칸 — 피그마 Size Large · Medium · Small 실측. 칸 40 · 32 · 24 + 틀 여백 4 = 전체 48 · 40 · 32.
 * 틀 모서리 = 칸 모서리 + 여백 4(16 · 12 · 8).
 */
const BOX: Record<SegmentSize, { height: number; pad: string; gap: number; icon: number; radius: number; trackRadius: number; font: string }> = {
  lg: { height: 40, pad: '0 16px', gap: 6, icon: 24, radius: 12, trackRadius: 16, font: font.body1Size },
  md: { height: 32, pad: '0 12px', gap: 4, icon: 16, radius: 8, trackRadius: 12, font: font.body2Size },
  sm: { height: 24, pad: '0 10px', gap: 4, icon: 16, radius: 4, trackRadius: 8, font: font.body3Size },
};
const RADIUS_IDLE = 20;
/**
 * 상자형(filled·outlined)의 바탕 틀 — 피그마 `SegmentControl Group`(2.0.0). 칸 둘레에 여백 4.
 * 1.2 까지는 틀이 없어 흰 바탕에 놓인 outlined 가 배경과 구분되지 않았다.
 */
const TRACK_PAD = 4;
/** outlined 선택 면 — Elevation sm (2026-08-26 디자이너 확정) */
const OUTLINED_SHADOW = shadow.sm;

const base: CSSProperties = {
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  background: 'transparent',
  fontFamily: font.family,
  lineHeight: 1.5,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
};


/**
 * 선택되면 굵기가 700 이 되는데, 굵은 글자는 더 넓다 — 그대로 두면 고르던 칸이
 * 1px 씩 흔들린다(디자인은 선택해도 폭이 안 변한다).
 *
 * 같은 글자를 항상 굵게 한 벌 겹쳐 두고 그쪽이 칸 폭을 정하게 한다. 보이는 쪽은
 * 실제 굵기로 그리고, 폭을 정하는 쪽은 감춘다.
 */
function StableLabel({ bold, children }: { bold: boolean; children: ReactNode }) {
  return (
    <span style={{ display: 'grid', alignItems: 'center', justifyItems: 'center' }}>
      <span style={{ gridArea: '1 / 1', fontWeight: bold ? 700 : 500 }}>{children}</span>
      <span style={{ gridArea: '1 / 1', fontWeight: 700, visibility: 'hidden' }} aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

function SegmentControlBase({
  items,
  value,
  defaultValue,
  onChange,
  variant: variantProp,
  layout = 'hug',
  size: sizeProp,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}: SegmentControlProps) {
  // FormField 안이면 폼 값 고르기 — 기본 outlined, 이름·설명·필수·오류를 받는다(자기 prop 이 있으면 그게 이긴다)
  const formField = useFormFieldControl();
  const variant = variantProp ?? (formField ? 'outlined' : 'pill');
  // 기본 md(40), 767 이하는 lg 48 — Button·InputField·Select 와 같은 규칙(2.1.0)
  const mobile = useMedia('(max-width: 767px)');
  const size = sizeProp ?? (mobile ? 'lg' : 'md');
  const [hover, setHover] = useState<string | null>(null);
  /*
   * 선택 면(알약·박스)을 **하나만** 두고 옮긴다. 항목마다 background 를 켜고 끄면
   * 이동이 아니라 점멸이라 duration 토큰이 눈에 안 보인다.
   * 위치는 실측 — 항목 폭이 레이블 길이에 따라 다르고 layout=fill 이면 또 달라진다.
   */
  const listRef = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  // 제어(value)·비제어(defaultValue) 둘 다 받는다
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  /*
   * 세그먼트는 항상 하나가 골라져 있다 — 선택 안 된 상태가 없다(2026-11-02 디자인 확정).
   * value 가 항목에 없으면(빈 값 · 오타 · 사라진 항목) 첫 번째 쓸 수 있는 항목을 고른 모습으로 그린다.
   * 회색만 남으면 "아직 안 골랐다" 로 읽혀서, 답하지 않은 상태가 필요한 질문은 Radio 를 쓴다.
   */
  const raw = value !== undefined ? value : inner;
  const current = items.some((it) => it.value === raw) ? raw : items.find((it) => !it.disabled)?.value;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[data-active="true"]');
      if (!el) return setInk(null);
      setInk({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    for (const c of Array.from(list.children)) ro.observe(c);
    return () => ro.disconnect();
  }, [items, size, layout, variant, className, current]);

  const boxed = variant !== 'pill';
  const fill = layout === 'fill';
  const bx = BOX[size] ?? BOX.md;
  const pl = PILL[size] ?? PILL.md;

  return (
    <div
      className={className}
      // 폼 안에서는 값 하나 고르기(radiogroup) — 필수·오류 상태는 radiogroup 에서만 유효하다. 폼 밖은 그대로 tablist
      role={formField ? 'radiogroup' : 'tablist'}
      id={formField?.id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : formField?.labelId)}
      aria-describedby={joinIds(ariaDescribedBy, formField?.describedBy)}
      aria-required={formField?.required || undefined}
      aria-invalid={formField?.invalid || undefined}
      ref={listRef}
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        display: fill ? 'flex' : 'inline-flex',
        gap: boxed ? 0 : 4,
        alignItems: 'center',
        // hug 는 inline-flex 만으로는 세로 flex 부모(FormField · Stack)가 늘려 버린다 — 폭을 내용에 고정
        ...(fill ? { width: '100%' } : { width: 'fit-content', maxWidth: '100%' }),
        // 상자형 바탕 틀 — outlined 는 회색 트랙 위에서 흰 칸이 움직이고, filled 는 흰 틀(피그마와 같음)
        ...(boxed
          ? { padding: TRACK_PAD, borderRadius: bx.trackRadius, background: variant === 'outlined' ? color.fillNormal : color.backgroundBase }
          : null),
      }}
    >
      {/* 움직이는 선택 면 — 항목보다 뒤에 깔린다 */}
      {ink && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            zIndex: 0,
            left: ink.left,
            top: ink.top,
            width: ink.width,
            height: ink.height,
            borderRadius: boxed ? bx.radius : 999,
            background: boxed && variant === 'outlined' ? color.backgroundBase : color.accentNormal,
            ...(boxed && variant === 'outlined' ? { boxShadow: OUTLINED_SHADOW } : null),
            transition: `left ${motion.durationFast} ${motion.easeOut}, width ${motion.durationFast} ${motion.easeOut}`,
          }}
        />
      )}
      {items.map((it) => {
        const active = it.value === current;
        const hot = hover === it.value && !active && !it.disabled;

        // 캡슐형 — 선택 시 accent 로 채우고 개수 배지를 옆에 둔다
        const pill: CSSProperties = {
          ...base,
          gap: 4,
          height: pl.height,
          padding: pl.pad,
          borderRadius: 999,
          fontSize: pl.font,
          // 배경은 위 인디케이터가 그린다 — 여기서 켜면 이동 대신 점멸이 된다
          background: 'transparent',
          // 선택 시 글자는 accent 인디케이터(고정색) 위에 온다 — static-white
          color: active ? color.staticWhite : hot ? color.labelNormal : color.labelNeutral,
          fontWeight: active ? 700 : 500,
          transition: `color ${motion.durationFast} ${motion.easeOut}`,
        };

        // 상자형 — filled 는 accent 채움, outlined 는 흰 배경 + 그림자.
        // padding 은 상태와 무관하게 같다 — 선택할 때 칸이 흔들리지 않아야 한다
        const box: CSSProperties = {
          ...base,
          gap: bx.gap,
          height: bx.height,
          padding: bx.pad,
          fontSize: bx.font,
          borderRadius: active ? bx.radius : RADIUS_IDLE,
          background: 'transparent',
          transition: `color ${motion.durationFast} ${motion.easeOut}`,
          // 선택 면·그림자는 인디케이터 몫 — 여기서는 글자만 바꾼다
          ...(active
            ? variant === 'filled'
              ? { color: color.staticWhite, fontWeight: 700 } // filled 인디케이터 = accent(고정)
              : { color: color.labelNormal, fontWeight: 500 }
            : { color: hot ? color.labelNeutral : color.labelAssistive, fontWeight: 500 }),
        };

        return (
          <button
            key={it.value}
            type="button"
            role={formField ? 'radio' : 'tab'}
            aria-selected={formField ? undefined : active}
            aria-checked={formField ? active : undefined}
            data-active={active}
            disabled={it.disabled}
            onClick={() => {
              if (value === undefined) setInner(it.value);
              onChange?.(it.value);
            }}
            onMouseEnter={() => setHover(it.value)}
            onMouseLeave={() => setHover(null)}
            style={{
              position: 'relative', // 인디케이터(zIndex 0) 위에 글자가 오도록
              zIndex: 1,
              ...(boxed ? box : pill),
              ...(fill ? { flex: '1 0 0', minWidth: 0 } : null),
              ...(it.disabled ? { opacity: 0.35, cursor: 'not-allowed' } : null),
            }}
          >
            {boxed && it.icon && (
              <span style={{ display: 'flex', alignItems: 'center', width: bx.icon, height: bx.icon, flexShrink: 0 }}>{it.icon}</span>
            )}
            {/* outlined 선택은 굵기를 안 바꾼다(피그마 secondary Active = Medium) — 흰 칸과 그림자가 선택을 알린다 */}
            <StableLabel bold={active && variant !== 'outlined'}>{it.label}</StableLabel>
            {!boxed && it.count !== undefined && (
              <span
                style={{
                  fontSize: pl.count,
                  fontWeight: 400,
                  color: active ? color.staticWhite : color.labelAssistive,
                }}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export const SegmentControl = withSupported(SegmentControlBase, {
  variant: ['pill', 'filled', 'outlined'],
  layout: ['fill', 'hug'],
  size: ['lg', 'md', 'sm'],
  acceptsChildren: false,
});
