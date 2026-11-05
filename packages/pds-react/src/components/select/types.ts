import type { ReactNode } from 'react';

/**
 * 높이 축 — InputField 와 같은 5단계. 같은 높이의 Button 과 한 줄에 선다.
 * - `xl` 52: InputField xl(로그인형)과 나란히 놓을 때
 * - `lg` 48: 큰 폼 · 모바일 · Button 48 과 한 줄(1.2 까지 lg 는 52 였다)
 * - `md` 40: 기본(2.0 — 1.x 는 lg). 폼(FormField 안) · 검색 · Button 40 과 한 줄
 * - `sm` 32: 표 툴바·촘촘한 화면
 * - `xs` 28: 표 셀 안 등 좁은 곳(글자 13)
 */
export type SelectSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  /** 값이 없을 때 보이는 문구. 레이블 대체용으로 쓰지 않는다 */
  placeholder?: ReactNode;
  size?: SelectSize;
  disabled?: boolean;
  /** 트리거 폭. 기본은 부모를 채운다 */
  width?: number | string;
  id?: string;
  className?: string;
  /** 테두리만 오류색으로 — 오류 문구는 FormField 가 맡는다(FormField 가 자동으로 넣는다) */
  invalid?: boolean;
  /** 도움말·오류 문구 id — FormField 가 자동으로 넣는다 */
  'aria-describedby'?: string;
  /** 보이는 제목이 없을 때의 이름 — List Row 오른쪽처럼 FormField 밖에 둘 때 준다 */
  'aria-label'?: string;
}
