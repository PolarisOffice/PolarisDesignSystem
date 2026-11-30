/** sm = N 네모 18 · md = New 알약 24 · lg = New 알약 29 (Figma Badge size3 · MD · LG) */
export type NewBadgeSize = 'sm' | 'md' | 'lg';

/**
 * @deprecated 2.1.0 — 새로 쓰지 마세요. 알약 New 는 `<PillBadge>New</PillBadge>`, N 표시는 `<PillBadge size="xs">N</PillBadge>`(동그라미).
 * 지금 쓰는 곳은 그대로 동작한다(Card isNew 도 이 모양 그대로). 다음 메이저에서 정리한다.
 */
export interface NewBadgeProps {
  /** @default 'sm' */
  size?: NewBadgeSize;
  className?: string;
  style?: React.CSSProperties;
}
