import type { ButtonHTMLAttributes, ReactNode } from 'react';

/** 채움 계열 + 외곽선 계열 */
export type ButtonVariant =
  | 'primary'
  /** 흰 배경 + line/neutral 보더 */
  | 'default'
  | 'ai'
  | 'sub'
  | 'gray'
  | 'black'
  | 'delete'
  | 'ghost'
  | 'blackGhost'
  | 'deleteGhost'
  /** 면 · 테두리 없음. 작은 보조 동작(더 보기 · 초기화) */
  | 'text';

/** 높이(px)가 곧 이름 — 스펙 표기 그대로 숫자를 쓴다 */
export type ButtonSize = 64 | 54 | 48 | 40 | 32 | 24;

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** 채움·외곽선 계열 선택. 기본 `primary`, 목록 밖 값은 `primary` 로 대체된다(개발 모드에서 경고) */
  variant?: ButtonVariant;
  /**
   * 높이. 기본 40(2.0 — 1.x 는 48). 같은 줄의 InputField · Select · SegmentControl 은 size="md" 가 40 이다.
   * 큰 폼 · 모바일은 48, 표 툴바 · 설정 행은 32. ActionBar 안에서는 주지 않는다(ActionBar 가 정한다)
   * @default 40
   */
  size?: ButtonSize;
  /** 컨테이너 가로 전체를 채운다 */
  fullWidth?: boolean;
  /**
   * 주면 다른 화면으로 가는 링크로 그린다(모양은 같다). Next.js 앱은 PdsProvider 로 Next 링크가 된다.
   * disabled · loading 이면 링크 대신 누를 수 없는 버튼으로 그린다
   */
  href?: string;
  /** 진행 중 표시. 클릭이 막히고 aria-busy 가 붙는다 */
  loading?: boolean;
  /** 레이블 왼쪽 아이콘 */
  leftIcon?: ReactNode;
  /** 레이블 오른쪽 아이콘 */
  rightIcon?: ReactNode;
}
