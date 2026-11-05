import type { InputHTMLAttributes, ReactNode } from 'react';

/**
 * 상태 축.
 * focus 는 상호작용으로 결정되므로 prop 으로 받지 않는다.
 */
export type InputStatus = 'default' | 'error';

/**
 * 높이 축 — Select 와 같은 5단계. 같은 높이의 Button 과 한 줄에 선다.
 * - `xl` 52: 칸 안에 제목이 들어가는 로그인형(칸이 한두 개뿐인 화면)
 * - `lg` 48: 큰 폼 · 모바일 · Button 48 과 한 줄(1.2 까지 lg 는 52 였다)
 * - `md` 40: 기본(label 이 없을 때). 폼(FormField 안) · 검색창 · Button 40 과 한 줄
 * - `sm` 32: 표 툴바·촘촘한 화면
 * - `xs` 28: 표 셀 안 등 좁은 곳(글자 13)
 */
export type InputFieldSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';

export interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * 기본은 `label` 이 있으면 `'xl'`(52, 칸 안 제목), 없으면 `'md'`(40 — 2.0. 1.x 는 `'lg'` 48).
   * `xl` 밖은 필드 안 제목(label)을 **그리지 않는다** — 줄 높이에 제목이 올라올 자리가 없다.
   * 문자열 label 은 접근성 이름(aria-label)으로 옮기고, 그 밖엔 `aria-label` 로 준다.
   * 폼에서는 FormField 로 감싸 제목을 칸 밖에 두고 `md`(40)를 쓴다.
   */
  size?: InputFieldSize;
  /**
   * 필드 **안 상단**에 작게 뜨는 제목. 값이 있거나 포커스일 때만 보이고,
   * 비어 있을 때는 placeholder 자리를 내준다.
   */
  label?: ReactNode;
  /** 오류 문구. 주면 테두리가 오류색이 되고 아래에 아이콘과 함께 뜬다 */
  error?: ReactNode;
  /**
   * 문구 없이 테두리만 오류색으로 — FormField 가 오류 문구를 맡을 때 쓴다(FormField 가 자동으로 넣는다).
   * 혼자 쓸 때 문구까지 보이려면 `error` 를 쓴다.
   */
  invalid?: boolean;
  /**
   * 왼쪽 아이콘 — xl·lg·md 18×18, sm·xs 16×16. 패키지 아이콘은 `size` 를 주지 않으면
   * 이 크기에 맞춰진다(`size` 를 직접 주면 그 값을 따른다).
   */
  leftIcon?: ReactNode;
  /**
   * 값 가림/보임 토글(우측 24×24). **비밀번호 전용**이다 —
   * 다른 용도의 우측 아이콘을 여기에 넣지 않는다.
   *
   * 기본값은 `type === 'password'` — PDS 규칙이 비밀번호 필드에 눈 아이콘을
   * 항상 요구하므로, 끄려면 `revealToggle={false}` 를 명시한다.
   */
  revealToggle?: boolean;
  /**
   * 값이 있을 때 오른쪽에 지우기 버튼(xl·lg·md 24×24, sm·xs 20×20)을 띄운다. 누르거나 입력 중 Esc 를
   * 누르면 `onClear` 를 부르고 입력에 포커스를 돌려준다. 제어형이면 호출자가
   * `onClear` 에서 value 를 비운다(비제어면 컴포넌트가 비운다).
   *
   * `revealToggle` 과 함께 켜면 무시된다 — 우측 자리는 하나다.
   */
  clearable?: boolean;
  onClear?: () => void;
  /** 지우기 버튼의 접근성 이름. 기본 '입력 지우기' */
  clearLabel?: string;
  /** 칸 오른쪽에 글자 수(지금/최대). `maxLength` 가 있을 때만 보인다 — Textarea 의 showCount 와 같다 */
  showCount?: boolean;
  /** 컨테이너 가로 전체를 채운다 */
  fullWidth?: boolean;
}
