import type { ReactNode } from 'react';
import type { PaginationProps } from '../../components/pagination/types.js';
import type { TableColumn, TableSort } from '../../components/table/types.js';
import type { TemplateHeaderProps, TemplateSearch, TemplateTab } from '../types.js';

export type ListTemplateTab = TemplateTab;
export type ListTemplateSearch = TemplateSearch;

/**
 * 목록 · 표 템플릿 — 같은 종류가 여러 건 쌓이는 화면(구성원 · 계약서 · 신청 내역).
 * 위에서 아래로 Page Header → 상태 탭 → 검색 줄 → 표 → 페이지 이동. 순서와 간격은 템플릿이 정한다.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 * 검색 · 탭 · 필터로 실제 목록을 거르는 일은 앱이 한다. 템플릿은 넘겨받은 rows 를 그린다.
 */
export interface ListTemplateProps<Row> extends TemplateHeaderProps {
  /** 상태 탭. 없으면 탭 줄을 그리지 않는다 */
  tabs?: ListTemplateTab[];
  tab?: string;
  onTabChange?: (value: string) => void;
  /** 검색 칸(넓은 화면 280, 좁은 화면 한 줄). 없으면 그리지 않는다 */
  search?: ListTemplateSearch;
  /** 검색 칸 오른쪽 고르는 칸들(Select 등). size="sm" 으로 맞춘다 */
  filters?: ReactNode;
  /** 검색 줄 오른쪽 끝(필터 버튼 등). size 32 */
  toolbarEnd?: ReactNode;
  columns: Array<TableColumn<Row>>;
  rows: Row[];
  rowKey: (row: Row, index: number) => string;
  onRowClick?: (row: Row, index: number) => void;
  /** 정렬 — Table 의 sort · onSortChange 그대로. 정렬할 열은 columns 에 sortable 을 준다. 실제로 줄을 다시 세우는 일은 앱이 한다 */
  sort?: TableSort | null;
  onSortChange?: (next: TableSort | null) => void;
  loading?: boolean;
  /**
   * 표가 비었을 때 보일 안내(<TableEmpty>). 처음부터 없음 · 검색 결과 없음 · 불러오기 실패를 앱이 골라 넘긴다.
   * 없으면 "항목이 없어요". 안내 안 버튼은 size 32
   */
  emptyState?: ReactNode;
  /** 행 고르기(체크박스). 주면 선택 열이 생긴다 */
  selectedKeys?: string[];
  onSelectedKeysChange?: (keys: string[]) => void;
  /** 고를 수 있는 줄만 체크박스를 켠다(예: 결제완료 주문만 송장 등록). 없으면 모든 줄 */
  isRowSelectable?: (row: Row) => boolean;
  /** 여러 행을 골랐을 때 검색 줄 대신 나오는 버튼들. size 24 */
  selectionActions?: ReactNode;
  /** 페이지 이동. 없거나 rows 가 비면 그리지 않는다 */
  pagination?: PaginationProps;
}
