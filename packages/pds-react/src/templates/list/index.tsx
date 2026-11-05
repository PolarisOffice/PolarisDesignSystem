'use client';

import { SearchIcon } from '../../icons/index.js';
import { InputField } from '../../components/input/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { Pagination } from '../../components/pagination/index.js';
import { Stack } from '../../components/stack/index.js';
import { Table, TableEmpty } from '../../components/table/index.js';
import { TableToolbar } from '../../components/table-toolbar/index.js';
import { Tabs } from '../../components/tab/index.js';
import { useMedia } from '../../components/table/cell.js';
import { TemplatePage } from '../page.js';

import type { ListTemplateProps } from './types.js';

/** 목록 · 표 템플릿 — 설명은 types.ts. 탭 ↔ 검색 줄 16, 검색 줄 · 표 · 페이지 이동 12 */
export function ListTemplate<Row>({
  title,
  description,
  actions,
  moreActions,
  tabs,
  tab,
  onTabChange,
  search,
  filters,
  toolbarEnd,
  columns,
  rows,
  rowKey,
  onRowClick,
  sort,
  onSortChange,
  loading,
  emptyState,
  selectedKeys,
  onSelectedKeysChange,
  isRowSelectable,
  selectionActions,
  pagination,
}: ListTemplateProps<Row>) {
  // 넓은 화면은 검색 칸 280(문서 보관함 · 게시판과 같다), 좁은 화면은 TableToolbar 가 한 줄로 늘린다
  const narrow = useMedia('(max-width: 767px)');
  const searchField = search && (
    <InputField
      size="sm"
      fullWidth={!narrow}
      placeholder={search.placeholder ?? '검색'}
      aria-label={search.label ?? search.placeholder ?? '검색'}
      leftIcon={<SearchIcon size={16} />}
      value={search.value}
      onChange={(e) => search.onChange(e.target.value)}
    />
  );
  const hasToolbar = search || filters || toolbarEnd;
  const selecting = selectedKeys && selectedKeys.length > 0 && onSelectedKeysChange;
  return (
    <TemplatePage>
      <PageHeader title={title} description={description} actions={actions} moreActions={moreActions} />
      <Stack gap="sm">
        {tabs && <Tabs variant="secondary" size="small" items={tabs} value={tab} onChange={onTabChange} />}
        <Stack gap="xs">
          {(hasToolbar || selecting) && (
            <TableToolbar
              start={
                <>
                  {searchField && (narrow ? searchField : <div style={{ width: 280, maxWidth: '100%' }}>{searchField}</div>)}
                  {filters}
                </>
              }
              end={toolbarEnd}
              selection={
                selecting
                  ? { count: selectedKeys.length, actions: selectionActions, onClear: () => onSelectedKeysChange([]) }
                  : undefined
              }
            />
          )}
          <Table
            columns={columns}
            rows={rows}
            rowKey={rowKey}
            onRowClick={onRowClick}
            sort={sort}
            onSortChange={onSortChange}
            loading={loading}
            emptyState={emptyState ?? <TableEmpty title="항목이 없어요" />}
            selectedKeys={selectedKeys}
            onSelectedKeysChange={onSelectedKeysChange}
            isRowSelectable={isRowSelectable}
          />
          {pagination && rows.length > 0 && <Pagination {...pagination} />}
        </Stack>
      </Stack>
    </TemplatePage>
  );
}
