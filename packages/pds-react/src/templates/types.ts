import type { MouseEventHandler, ReactNode } from 'react';
import type { PageHeaderMoreAction } from '../components/page-header/types.js';

/** 정보 · 설정 한 줄(ListRow) — 왼쪽 제목, 오른쪽 값이나 조작 */
export interface TemplateRow {
  title: ReactNode;
  description?: ReactNode;
  /** 왼쪽 아이콘 */
  leading?: ReactNode;
  /** 오른쪽 값 · 배지 · Toggle · Select 등 */
  trailing?: ReactNode;
  /** 오른쪽 화살표(다른 화면으로 이동하는 줄) */
  chevron?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}

/** 옆 칸 카드 하나 — rows 를 주면 줄 목록, children 을 주면 그대로 */
export interface TemplateSideCard {
  title: ReactNode;
  rows?: TemplateRow[];
  children?: ReactNode;
}

/** 모든 템플릿이 공통으로 받는 화면 머리(Page Header) */
export interface TemplateHeaderProps {
  /** 화면 제목 */
  title: ReactNode;
  /** 제목 아래 한 줄 설명 */
  description?: ReactNode;
  /** 오른쪽 위 주 버튼. 예: <Button>저장</Button> */
  actions?: ReactNode;
  /** 자주 쓰지 않는 동작(내보내기 등). 좁은 화면에서는 ⋯ 메뉴로 접힌다 */
  moreActions?: PageHeaderMoreAction[];
}

export interface TemplateTab {
  value: string;
  label: ReactNode;
  /** 탭 옆 개수 */
  count?: number;
}

export interface TemplateSearch {
  value: string;
  onChange: (value: string) => void;
  /** 예: "문서 이름 검색" */
  placeholder?: string;
  /** 화면 읽기 프로그램이 읽는 이름. 없으면 placeholder */
  label?: string;
}
