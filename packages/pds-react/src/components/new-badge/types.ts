/** sm = N 네모 18 · md = New 알약 24 · lg = New 알약 29 (Figma Badge size3 · MD · LG) */
export type NewBadgeSize = 'sm' | 'md' | 'lg';

export interface NewBadgeProps {
  /** @default 'sm' */
  size?: NewBadgeSize;
  className?: string;
  style?: React.CSSProperties;
}
