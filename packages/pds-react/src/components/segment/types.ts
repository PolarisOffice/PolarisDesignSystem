import type { ReactNode } from 'react';

/**
 * pill — 캡슐형(필터 태그, 개수 배지 지원)
 * filled — 흰 틀 안에서 선택 항목을 accent 로 채운다(주요 뷰 전환)
 * outlined — 회색 트랙 안에서 선택 항목이 흰 배경 + 그림자(폼·설정에서 값 하나 고르기). 피그마 이름은 Secondary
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
  /** 좌측 아이콘(선택 — 기본 없음). filled · outlined 에서만 보이고 lg 24 · md · sm 16 칸에 그려진다 */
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
  /** 기본은 FormField 안이면 'outlined'(피그마 Secondary — 폼 값 고르기), 밖이면 'pill'(카테고리 고르기) */
  variant?: SegmentVariant;
  /** @default 'hug' */
  layout?: SegmentLayout;
  /** 기본 'md'(40), 767px 이하는 'lg'(48) — Button·InputField·Select 와 같다 */
  size?: SegmentSize;
  className?: string;
  /** 접근성 이름. FormField 안이면 제목이 이름이 되니 따로 주지 않는다 */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** 설명 id. FormField 안이면 도움말·오류 id 가 뒤에 붙는다 */
  'aria-describedby'?: string;
}
