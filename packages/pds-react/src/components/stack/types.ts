import type { CSSProperties, ElementType, ReactNode } from 'react';
import type { SpacingToken } from '../../tokens.js';

export type StackAlign = 'start' | 'center' | 'end' | 'stretch';
export type InlineJustify = 'start' | 'center' | 'end' | 'between';

interface LayoutBaseProps {
  children?: ReactNode;
  /** 그릴 태그. 기본 div — 목록이면 'ul', 구역이면 'section' */
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

export interface StackProps extends LayoutBaseProps {
  /**
   * 세로 간격 — **spacing 토큰 이름만** 받는다(px 를 받지 않는다). 기본 'sm'(16, 폼 항목 사이).
   * 화면 조합 값: 라벨↔설명 '3xs'(4) · 폼 항목 사이 'sm'(16) · 카드·표 블록 사이 'lg'(24) · 큰 구역 사이 '3xl'(48)
   */
  gap?: SpacingToken;
  /** 가로 정렬. 기본 'stretch'(자식이 폭을 채운다) */
  align?: StackAlign;
}

export interface InlineProps extends LayoutBaseProps {
  /** 가로 간격 — spacing 토큰 이름. 기본 '2xs'(8, 버튼·아이콘 사이) */
  gap?: SpacingToken;
  /** 세로 정렬. 기본 'center' */
  align?: StackAlign;
  /** 가로 배치. 'between' 은 양 끝으로 벌린다 */
  justify?: InlineJustify;
  /** 넘치면 다음 줄로. 기본 true */
  wrap?: boolean;
}

/**
 * 콘텐츠 최대 폭 단계.
 * - `sm` 720: 폼·문서(읽는 글)
 * - `md` 960: 일반 화면(기본)
 * - `lg` 1200: 표·대시보드
 * - `full`: 제한 없음
 */
export type ContainerSize = 'sm' | 'md' | 'lg' | 'full';

export interface ContainerProps extends LayoutBaseProps {
  size?: ContainerSize;
  /**
   * 본문 옆에 붙는 영역(신청 요약·결재선·도움말). 주면 **본문 + 옆 320** 의 2열이 되고 size 는 무시한다
   * (전체 최대 1064 — 본문 칸은 sm 과 같은 폭). 둘이 한 줄에 안 들어가는 좁은 화면에서는 옆 영역이 본문 아래로 내려간다.
   * 옆에 둘 내용이 없으면 쓰지 않는다 — 빈 화면을 채우려고 만들지 않는다.
   */
  aside?: ReactNode;
}
