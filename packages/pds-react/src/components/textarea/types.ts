import type { TextareaHTMLAttributes } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * 문구 없이 테두리만 오류색으로. 오류 문구는 FormField 가 맡는다(FormField 안에 넣으면 자동으로 들어간다).
   */
  invalid?: boolean;
  /** 오른쪽 아래에 글자 수(지금/최대). `maxLength` 가 있을 때만 보인다 */
  showCount?: boolean;
  /** 컨테이너 가로 전체를 채운다. 기본 true — 여러 줄 입력은 보통 폼 폭을 다 쓴다 */
  fullWidth?: boolean;
}
