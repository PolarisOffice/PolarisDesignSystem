import type { ReactNode } from 'react';

/**
 * pill — 캡슐형(필터 태그, 개수 배지 지원)
 * filled — 흰 틀 안에서 선택 항목을 accent 로 채운다(주요 뷰 전환)
 * outlined — 회색 트랙 안에서 선택 항목이 흰 배경 + 그림자(서브 컨트롤 · 설정 값)
 */
export type SegmentVariant = 'pill' | 'filled' | 'outlined';

/** fill = 균등 분할 · hug = 레이블 길이만큼 */
export type SegmentLayout = 'fill' | 'hug';

/**
 * Button · InputField · Select 와 같은 전체 높이 사다리 — lg 48 · md 40(기본) · sm 32(2.0.0).
 * 옆 컨트롤과 같은 size 를 주면 높이가 맞는다. 상자형(filled·outlined)은 칸 40 · 32 · 24 + 틀 여백 4,
 * pill 은 틀이 없어 칸 높이가 전체 높이다.
 */
export type SegmentSize = 'lg' | 'md' | 'sm';

export interface SegmentItem {
  value: string;
  label: ReactNode;
  /** pill 전용 개수 배지 */
  count?: ReactNode;
  /** 좌측 아이콘 */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentControlProps {
  items: SegmentItem[];
  /** 제어 모드. 항목에 없는 값(빈 값 포함)이면 첫 항목이 골라진 모습이 된다 — 선택 안 된 상태는 없다 */
  value?: string;
  /** 비제어 모드의 초기 선택 */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** @default 'pill' */
  variant?: SegmentVariant;
  /** @default 'hug' */
  layout?: SegmentLayout;
  /** @default 'md' */
  size?: SegmentSize;
  className?: string;
}
