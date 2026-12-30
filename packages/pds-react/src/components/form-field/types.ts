import type { CSSProperties, ReactNode } from 'react';

export interface FormFieldProps {
  /** 입력칸 위에 항상 보이는 제목 */
  label: ReactNode;
  /** 필수 항목 표시(빨간 *). 보조기기에는 입력칸의 aria-required 로 전한다 */
  required?: boolean;
  /** 입력칸 아래 한 줄 설명. 오류가 있으면 오류 문구가 이 자리를 대신한다 */
  helper?: ReactNode;
  /**
   * 오류 문구. 주면 입력칸 테두리가 오류색이 되고(입력칸의 `invalid` 를 자동으로 켠다)
   * 도움말 자리에 문구가 뜬다. 입력칸에는 `error` 를 따로 주지 않는다 — 문구가 두 번 뜬다.
   */
  error?: ReactNode;
  /**
   * 입력칸 **하나** — InputField(폼에서는 size="md" 40 기본)·Textarea·Select·SegmentControl(폼 안 기본 outlined)·
   * RadioGroup·DatePicker(날짜·기간 — InputField type="date" 대신, 기간은 mode="range" 하나)·FileUpload(파일 첨부).
   * id·제목 연결·aria-describedby·aria-required·invalid 는 FormField 가 컨텍스트로 넣어 준다(입력칸에 따로 주지 않는다).
   */
  children: ReactNode;
  /** 입력칸 id. 없으면 자동으로 만든다. 입력칸에 직접 id 를 주면 제목(label)과 연결이 끊기니 여기에 준다 */
  id?: string;
  className?: string;
  style?: CSSProperties;
}
