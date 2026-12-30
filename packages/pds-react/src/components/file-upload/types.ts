import type { CSSProperties, ReactNode } from 'react';

/** `dropzone` = 올리는 게 그 화면의 주된 일일 때(큰 영역) · `field` = 폼 안의 한 항목(Input Field 와 같은 높이의 입력칸) */
export type FileUploadVariant = 'dropzone' | 'field';

/** 입력칸형 크기 — Input Field 와 같은 이름 · 높이(lg 48 · md 40 · sm 32). 영역형에는 쓰지 않는다 */
export type FileUploadSize = 'lg' | 'md' | 'sm';

/** 목록에 보이는 파일 한 줄. 목록은 앱이 들고 있다(고른 파일 · 올리기 진행 · 실패 이유) */
export interface FileUploadItem {
  /** 빼기 · key 에 쓰는 고유 값 */
  id: string;
  /** 파일 이름 */
  name: string;
  /** 크기(바이트). 끝난 줄에 "PDF · 1.2MB" 처럼 보인다 */
  size?: number;
  /** 기본 `done`. `uploading` 은 진행 막대, `error` 는 빨간 이유 문구 */
  status?: 'done' | 'uploading' | 'error';
  /** 올리는 중 진행률 0~100 */
  progress?: number;
  /** 실패 이유. 예: "30MB를 넘어 올리지 못했어요." */
  error?: ReactNode;
}

/** accept · maxSize 에 맞지 않아 걸러진 파일과 이유 */
export interface FileUploadRejection {
  file: File;
  reason: 'type' | 'size';
}

export interface FileUploadProps {
  /** 기본 `field` */
  variant?: FileUploadVariant;
  /**
   * 입력칸형 높이. 같은 줄 · 같은 폼의 Input Field 와 맞춘다 — lg 48(버튼 40) · md 40(버튼 32) · sm 32(버튼 24).
   * 주지 않으면 Input Field 처럼 md, 767px 이하에서는 lg. 영역형에는 쓰지 않는다
   */
  size?: FileUploadSize;
  /** 고를 수 있는 형식 — `<input type="file">` 의 accept 와 같다. 예: `.pdf,image/*` */
  accept?: string;
  /** 여러 개를 한 번에 고를 수 있다 */
  multiple?: boolean;
  /** 파일 하나의 최대 크기(바이트). 넘으면 rejected 로 넘어온다 */
  maxSize?: number;
  /** 아래 목록에 보일 파일들 */
  files?: FileUploadItem[];
  /**
   * 파일을 골랐거나 끌어다 놓았을 때. accept · maxSize 에 맞는 파일은 accepted, 아닌 파일은 rejected 로 나눠 준다.
   * rejected 도 조용히 버리지 말고 files 에 `status: 'error'` 로 넣어 이유를 보여 준다.
   */
  onSelect?: (accepted: File[], rejected: FileUploadRejection[]) => void;
  /** 목록 줄의 X 를 눌렀을 때. 카드가 접히는 움직임(0.25초)이 끝난 뒤 온다 — 앱은 files 에서 빼기만 한다 */
  onRemove?: (id: string) => void;
  /** dropzone 가운데 문구. 기본 "누르거나 파일을 끌어다 놓아 올리기" */
  title?: ReactNode;
  /** dropzone 의 형식 · 크기 안내. 예: "30MB 이하 JPG · PNG · WEBP". field 의 안내는 FormField helper 로 준다 */
  description?: ReactNode;
  /** field 에 파일이 없을 때 문구. 기본 "선택한 파일 없음" */
  placeholder?: string;
  /** field 오른쪽 버튼 글자. 기본 "파일 선택" */
  buttonLabel?: string;
  disabled?: boolean;
  /** field 테두리를 오류색으로(FormField error 면 자동) */
  invalid?: boolean;
  id?: string;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}
