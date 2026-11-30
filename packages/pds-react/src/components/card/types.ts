import type { MouseEventHandler, ReactNode } from 'react';

export interface CardProps {
  /** 제목 한 줄. Body2 14 · Bold, 길면 말줄임. 없으면 머리 영역 없이 내용만(숫자 타일) */
  title?: ReactNode;
  /** 제목 아래 설명(선택). Body3 13 · label-alternative. 만든 사람·날짜도 여기에 */
  description?: ReactNode;
  /**
   * 제목 옆 배지 하나 — StatusBadge(상태) 또는 Badge(라벨).
   * 미디어가 없는 카드의 New 는 `isNew` 를 쓴다(제목 옆에 빨강 N 동그라미 — PillBadge size="xs" — 가 붙는다)
   */
  badge?: ReactNode;
  /**
   * 새로 생긴 항목. 미디어가 있으면 미리보기 오른쪽 위(위 12 · 오른쪽 12)에 띄우고,
   * 없으면 제목 옆에 붙인다(PillBadge xs)
   */
  isNew?: boolean;
  /** 카드 맨 위 미리보기(사진·문서 썸네일). 여백 없이 꽉 채운다 */
  media?: ReactNode;
  /** @default 160 — 미디어 영역 높이 */
  mediaHeight?: number;
  /**
   * 오른쪽 위 동작 하나 — IconButton(MoreIcon) 또는 작은 Button.
   * 카드 전체가 눌리는 카드(onClick·href·selected)에는 두지 않는다
   */
  action?: ReactNode;
  /** 바닥(위에 선 하나). 왼쪽 정보 글자 + 오른쪽 버튼 하나를 양끝으로 놓는다 */
  footer?: ReactNode;
  /** 내용 — 목록·숫자·진행 막대 같은 다른 컴포넌트 */
  children?: ReactNode;
  /** 내용의 좌우·아래 여백을 없앤다. 목록(ListRow)·표를 꽉 채울 때 */
  flush?: boolean;
  /** 주면 카드 전체가 버튼이 된다(올렸을 때 선이 진해지고 그림자) */
  onClick?: MouseEventHandler<HTMLElement>;
  /** 주면 카드 전체가 링크가 된다 */
  href?: string;
  /**
   * 주면 고르는 카드가 된다(aria-pressed). 고른 카드는 파란 선 한 줄 + 체크.
   * 체크 자리: 미디어가 있으면 왼쪽 위에 겹치고, 없으면 오른쪽 위(제목 줄 끝 — 고르기 전에도 빈 체크가 보인다).
   * 바꾸는 일은 onClick 에서 한다
   */
  selected?: boolean;
  /** 누를 수 없는 카드. 바탕 회색, 내용 흐리게 */
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
