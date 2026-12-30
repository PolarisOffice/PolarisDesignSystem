'use client';

import { createContext, useContext } from 'react';

/**
 * FormField → 입력칸(InputField·Textarea·Select·SegmentControl·RadioGroup·DatePicker·FileUpload) 연결 정보.
 *
 * 자식 props 를 cloneElement 로 덮어쓰지 않고 컨텍스트로 내려 준다 — 서버 컴포넌트에서 만든 자식은
 * 클라이언트에 지연(lazy) 요소로 넘어와 cloneElement 가 먹지 않는다(하이드레이션 불일치, 2026-10-26 실측).
 * 입력칸은 자기 prop 이 있으면 그걸 우선하고, 없을 때만 이 값을 쓴다.
 */
export interface FormFieldControl {
  id: string;
  /** 제목(`<label>`)의 id — 묶음 컨트롤(SegmentControl·RadioGroup)은 htmlFor 대신 aria-labelledby 로 이름을 받는다 */
  labelId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

export const FormFieldContext = createContext<FormFieldControl | null>(null);

export const useFormFieldControl = () => useContext(FormFieldContext);

/** 입력칸 쪽 aria-describedby 합치기 — 자기 것 + FormField 문구 */
export const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;
