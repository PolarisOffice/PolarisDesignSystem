'use client';

import { useId } from 'react';

import { color, font, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { FormFieldContext } from './context.js';

import type { FormFieldProps } from './types.js';

/**
 * PDS Figma `Component/Action → Form Field` (2026-10-26 신설, 피그마 초안 3973:4264 승격).
 *
 * 폼 항목 한 줄 = 제목(위) + 입력칸 + 도움말/오류(아래). 제목↔입력칸 8, 입력칸↔문구 8.
 * 입력칸 종류가 섞여도(InputField·Textarea·Select·SegmentControl·RadioGroup·DatePicker·FileUpload) 제목 위치·간격·문구가 같아지게 하는 틀이다.
 * 오류 문구는 FormField 만 그리고 입력칸은 테두리만 바꾼다(2026-10-26 결정). 오류 문구는 InputField 처럼 아이콘 + 글자(2026-11-03).
 * id·제목 id·aria-describedby·aria-required·invalid 는 컨텍스트로 입력칸에 전한다(context.ts 머리말).
 * 묶음 컨트롤(SegmentControl·RadioGroup)은 제목을 aria-labelledby 로 받는다 — htmlFor 는 칸 하나만 가리킬 수 있다.
 */
function FormFieldBase({ label, required = false, helper, error, children, id, className, style }: FormFieldProps) {
  const autoId = useId();
  const controlId = id ?? autoId;
  const message = error ?? helper;
  const messageId = message ? `${controlId}-message` : undefined;
  const labelId = `${controlId}-label`;

  return (
    <FormFieldContext.Provider value={{ id: controlId, labelId, describedBy: messageId, invalid: Boolean(error), required }}>
      <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: spacing['2xs'], ...style }}>
        <label
          id={labelId}
          htmlFor={controlId}
          style={{
            display: 'flex',
            gap: spacing['4xs'],
            fontFamily: font.family,
            fontSize: font.body2Size,
            fontWeight: 500,
            lineHeight: font.body2LineHeight,
            color: color.labelNeutral,
          }}
        >
          {label}
          {required && (
            <span aria-hidden style={{ color: color.stateError }}>
              *
            </span>
          )}
        </label>
        {children}
        {error ? (
          // 오류는 InputField 오류와 같은 모양 — 아이콘 14 + Caption1 12, 도움말과 같은 크기(2026-11-16 피드백 — 13 이면 도움말이 오류로 바뀔 때 글자가 커지고 줄이 밀렸다)
          <span id={messageId} role="alert" style={{ display: 'flex', alignItems: 'flex-start', gap: spacing['3xs'] }}>
            <span aria-hidden style={{ display: 'flex', alignItems: 'center', width: 14, height: 16, flexShrink: 0 }}>
              <svg width="14" height="14" viewBox="0 0 16 16" focusable="false">
                <circle cx="8" cy="8" r="8" fill={color.stateError} />
                <path d="M8 4.2V8.9" stroke={color.staticWhite} strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="8" cy="11.4" r="0.95" fill={color.staticWhite} />
              </svg>
            </span>
            <span style={{ fontFamily: font.family, fontSize: font.caption1Size, lineHeight: font.caption1LineHeight, color: color.stateError }}>{error}</span>
          </span>
        ) : message && (
          <span
            id={messageId}
            style={{
              fontFamily: font.family,
              fontSize: font.caption1Size,
              lineHeight: font.caption1LineHeight,
              color: color.labelAlternative,
            }}
          >
            {message}
          </span>
        )}
      </div>
    </FormFieldContext.Provider>
  );
}

export const FormField = withSupported(FormFieldBase, {});
