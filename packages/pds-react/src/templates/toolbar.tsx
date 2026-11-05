import { SearchIcon } from '../icons/index.js';
import { InputField } from '../components/input/index.js';
import { Inline, Stack } from '../components/stack/index.js';
import { Tabs } from '../components/tab/index.js';

import type { ReactNode } from 'react';
import type { TemplateSearch, TemplateTab } from './types.js';

/** 탭 + (검색 칸 280 · 오른쪽 정렬 칸) — 카드 · 글 목록용. 탭 ↔ 검색 줄 16 */
export function TabsAndSearch({
  tabs,
  tab,
  onTabChange,
  search,
  end,
}: {
  tabs?: TemplateTab[];
  tab?: string;
  onTabChange?: (v: string) => void;
  search?: TemplateSearch;
  end?: ReactNode;
}) {
  if (!tabs && !search && !end) return null;
  return (
    <Stack gap="sm">
      {tabs && <Tabs variant="secondary" size="small" items={tabs} value={tab} onChange={onTabChange} />}
      {(search || end) && (
        <Inline justify="between">
          <div style={{ width: 280, maxWidth: '100%' }}>
            {search && (
              <InputField
                size="sm"
                fullWidth
                placeholder={search.placeholder ?? '검색'}
                aria-label={search.label ?? search.placeholder ?? '검색'}
                leftIcon={<SearchIcon size={16} />}
                value={search.value}
                onChange={(e) => search.onChange(e.target.value)}
              />
            )}
          </div>
          {end}
        </Inline>
      )}
    </Stack>
  );
}
