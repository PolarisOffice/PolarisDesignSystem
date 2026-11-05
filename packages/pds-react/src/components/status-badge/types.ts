import type { ReactNode } from 'react';

/**
 * 상태 색. 점 색만 바뀌고 면·글자는 모두 같다.
 * - neutral 대기·초안 · info 안내 · success 완료 · warning 확인 필요 · error 오류
 */
export type StatusBadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'error';

export interface StatusBadgeProps {
  /** 상태 이름. 짧게(대기·진행 중·완료·오류) */
  children: ReactNode;
  /** @default 'neutral' */
  tone?: StatusBadgeTone;
  className?: string;
  style?: React.CSSProperties;
}
