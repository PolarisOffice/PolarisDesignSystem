'use client';

import { Card } from '../../components/card/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { Skeleton } from '../../components/skeleton/index.js';
import { EmptyBlock } from '../empty.js';
import { TemplatePage } from '../page.js';
import { TabsAndSearch } from '../toolbar.js';

import type { CSSProperties, ReactNode } from 'react';
import type { CardProps } from '../../components/card/types.js';
import type { TemplateEmpty } from '../empty.js';
import type { TemplateHeaderProps, TemplateSearch, TemplateTab } from '../types.js';

/** 카드 4열(넓은 화면) → 좁아지면 저절로 줄어든다 */
const GRID: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--spacing-sm)' };

/**
 * 문서 보관함 템플릿 — 같은 종류의 파일이 쌓이는 화면. 종류 탭으로 나누고, 미리보기가 있는 카드를 깔아 고른다.
 * 머리 → 탭 · 검색 줄 → 카드 격자(최소 240, 사이 16).
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다. 거르기 · 정렬은 앱이 한다.
 */
export interface LibraryTemplateProps extends TemplateHeaderProps {
  tabs?: TemplateTab[];
  tab?: string;
  onTabChange?: (value: string) => void;
  search?: TemplateSearch;
  /** 검색 줄 오른쪽(정렬 Select size="sm") */
  toolbarEnd?: ReactNode;
  /** 카드들 — Card 의 값 그대로(media · isNew · title · description · action …) + id */
  items: Array<CardProps & { id: string }>;
  loading?: boolean;
  /** items 가 비었을 때 */
  empty?: TemplateEmpty;
}

export function LibraryTemplate({ title, description, actions, moreActions, tabs, tab, onTabChange, search, toolbarEnd, items, loading, empty }: LibraryTemplateProps) {
  return (
    <TemplatePage>
      <PageHeader title={title} description={description} actions={actions} moreActions={moreActions} />
      <TabsAndSearch tabs={tabs} tab={tab} onTabChange={onTabChange} search={search} end={toolbarEnd} />
      {loading ? (
        <div style={GRID} aria-busy>
          {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} width="100%" height={250} />)}
        </div>
      ) : items.length === 0 ? (
        <EmptyBlock {...(empty ?? { title: '항목이 없어요' })} />
      ) : (
        <div style={GRID}>
          {items.map(({ id, ...card }) => <Card key={id} {...card} />)}
        </div>
      )}
    </TemplatePage>
  );
}
