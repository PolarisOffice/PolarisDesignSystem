'use client';

import { forwardRef, useCallback, useRef, useState } from 'react';

import { color, font, radius, motion, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { joinIds, useFormFieldControl } from '../form-field/context.js';

import type { CSSProperties } from 'react';
import type { TextareaProps } from './types.js';

/**
 * PDS Figma `Component/Action → Textarea` (2026-10-26 신설, 피그마 초안 3972:4224 승격).
 *
 * InputField 와 같은 선(line-neutral)·포커스(accent)·오류(state-error)·반경(radius-sm)·글자(Body2 14).
 * 최소 높이 128, 내용이 길면 늘어나고 최대 높이는 없다. 비활성은 면이 fill-neutral 로 바뀐다.
 * 오류 문구는 그리지 않는다 — 폼에서는 FormField 가 맡는다.
 */
const MIN_HEIGHT = 128;

/** 비활성 글자 투명도 — 입력한 글자 · 안내 문구 · 글자 수가 함께 흐려진다 */
const DISABLED_TEXT_OPACITY = 0.4;

const valueStyle: CSSProperties = {
  flex: '1 0 auto',
  width: '100%',
  minHeight: 0,
  margin: 0,
  padding: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  resize: 'none',
  fontFamily: font.family,
  fontSize: font.body2Size,
  fontWeight: 400,
  lineHeight: font.body2LineHeight,
  color: color.labelNormal,
  // ponytail: 내용만큼 늘어나는 건 CSS field-sizing 하나로 한다. 지원하지 않는 브라우저(Firefox)는
  // 최소 높이 안에서 스크롤된다 — 자동 높이가 꼭 필요해지면 scrollHeight 로 맞추는 effect 를 더한다.
  ...({ fieldSizing: 'content' } as CSSProperties),
};

const TextareaBase = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    invalid = false,
    showCount = false,
    fullWidth = true,
    disabled = false,
    maxLength,
    value,
    defaultValue,
    onChange,
    onFocus,
    onBlur,
    style,
    className,
    id,
    'aria-describedby': describedBy,
    children: _children,
    ...rest
  },
  ref,
) {
  // FormField 안이면 그 id·문구·오류를 받는다(자기 prop 이 있으면 그게 이긴다)
  const formField = useFormFieldControl();
  const isInvalid = invalid || Boolean(formField?.invalid);
  const [focused, setFocused] = useState(false);
  const [innerLength, setInnerLength] = useState(String(defaultValue ?? '').length);
  const length = value !== undefined ? String(value).length : innerLength;

  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  const setRefs = useCallback(
    (el: HTMLTextAreaElement | null) => {
      innerRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );

  const borderColor = isInvalid ? color.stateError : focused ? color.accentNormal : color.lineNeutral;
  const counter = showCount && maxLength !== undefined;

  return (
    <div
      className={className}
      // 안쪽 여백을 눌러도 입력이 시작되게 — 입력칸 자체는 여백 안쪽에만 있다
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !disabled) {
          e.preventDefault();
          innerRef.current?.focus();
        }
      }}
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: spacing['2xs'],
        width: fullWidth ? '100%' : undefined,
        minHeight: MIN_HEIGHT,
        padding: `${spacing.xs} ${spacing.sm}`,
        border: `1px solid ${borderColor}`,
        borderRadius: radius.sm,
        background: disabled ? color.fillNeutral : color.backgroundBase,
        cursor: disabled ? 'not-allowed' : 'text',
        transition: `border-color ${motion.durationFast} ${motion.easeOut}`,
        ...style,
      }}
    >
      <textarea
        ref={setRefs}
        disabled={disabled}
        maxLength={maxLength}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        id={id ?? formField?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={joinIds(describedBy, formField?.describedBy)}
        aria-required={formField?.required || undefined}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        onChange={(e) => { if (value === undefined) setInnerLength(e.currentTarget.value.length); onChange?.(e); }}
        // 비활성은 입력한 글자와 안내 문구(placeholder)를 함께 흐리게 — 인라인 스타일로는 ::placeholder 색을 못 바꿔
        // 글자색만 바꾸면 안내 문구가 활성 때와 같아 보였다(2026-11-16 피드백). 투명도로 둘 다 낮춘다
        style={{ ...valueStyle, ...(disabled ? { opacity: DISABLED_TEXT_OPACITY, cursor: 'not-allowed' } : null) }}
        {...rest}
      />
      {counter && (
        <span
          style={{
            alignSelf: 'flex-end',
            fontFamily: font.family,
            fontSize: font.caption1Size,
            lineHeight: font.caption1LineHeight,
            color: color.labelAssistive,
            fontVariantNumeric: 'tabular-nums',
            ...(disabled ? { opacity: DISABLED_TEXT_OPACITY } : null),
          }}
        >
          {length.toLocaleString()} / {maxLength.toLocaleString()}
        </span>
      )}
    </div>
  );
});

export const Textarea = withSupported(TextareaBase, { acceptsChildren: false });
