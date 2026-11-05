'use client';

import { ChevronRightIcon } from '../../icons/index.js';
import { Card } from '../../components/card/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { ProgressBar } from '../../components/progress-bar/index.js';
import { Stack } from '../../components/stack/index.js';
import { useMedia } from '../../components/table/cell.js';
import { useLinkComponent } from '../../link.js';
import { TemplatePage } from '../page.js';

import type { CSSProperties, ReactNode } from 'react';
import type { CardProps } from '../../components/card/types.js';
import type { TemplateHeaderProps } from '../types.js';

export interface DashboardStat {
  label: ReactNode;
  value: ReactNode;
  /** 숫자 아래 한 줄(넓은 화면). 예: "오늘 들어온 문서 3건" */
  note?: ReactNode;
  /** 좁은 화면 한 칸에 들어갈 짧은 보조. 없으면 note */
  short?: ReactNode;
  /** 좋아진 숫자 — 보조 줄을 초록으로 */
  good?: boolean;
  /** 0~100 이면 진행 막대를 그린다(저장 공간 등) */
  progress?: number;
}

export interface DashboardNotice {
  /** 예: <StatusBadge tone="warning">예정</StatusBadge> */
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** 카드 바닥(작성자 · 날짜 · 자세히 보기) */
  footer?: ReactNode;
  /** 좁은 화면 한 줄 공지를 눌렀을 때 */
  href?: string;
}

/**
 * 대시보드 템플릿 — 처음 들어와 오늘 할 일과 최근 것을 한눈에 보는 화면.
 * 넓은 화면: 머리 → 숫자 카드 줄 → [큰 카드 | 공지 + 작은 카드들] → 최근 항목 카드 한 줄.
 * 좁은 화면(767 이하): 숫자는 한 카드 3칸 · 공지는 한 줄 · 카드는 차례로 · 최근 항목은 가로로 넘기기.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface DashboardTemplateProps extends TemplateHeaderProps {
  /**
   * 숫자 카드 — 셋 또는 넷. 셋 이하는 늘 한 줄, 넷은 넓은 화면(1280 이상)에서 한 줄 · 그보다 좁으면 2 × 2.
   * 3 + 1 처럼 한 장만 아래로 떨어지는 배치는 만들지 않는다. 다섯 이상은 칸 최소 220 으로 채운다
   */
  stats?: DashboardStat[];
  /** 왼쪽 큰 카드(결재 대기 목록 등) — <Card> */
  primary?: ReactNode;
  /** 오른쪽 위 공지 */
  notice?: DashboardNotice;
  /** 오른쪽 작은 카드들(오늘 할 일 등) — <Card> */
  secondary?: ReactNode;
  /** 맨 아래 최근 항목 */
  recent?: { title: ReactNode; action?: ReactNode; items: Array<CardProps & { id: string }> };
}

const row = (min: number): CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: 'var(--spacing-sm)', alignItems: 'start' });
const muted: CSSProperties = { fontSize: 13, color: 'var(--color-label-alternative)' };
const big: CSSProperties = { fontSize: 28, lineHeight: 1.4, fontWeight: 700, color: 'var(--color-label-normal)', margin: '8px 0' };
const banner: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--spacing-2xs)',
  padding: '12px 12px 12px 16px',
  borderRadius: 12,
  background: 'var(--color-fill-neutral)',
  color: 'var(--color-label-normal)',
  fontSize: 14,
  fontWeight: 500,
  textDecoration: 'none',
};
/** 가로로 넘기기 — 본문 좌우 여백(16)까지 넘쳐 화면 끝에서 잘리고, 카드 단위로 멈춘다 */
const carousel: CSSProperties = {
  display: 'flex',
  gap: 'var(--spacing-xs)',
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollPaddingInline: 16,
  margin: '0 -16px',
  padding: '0 16px 4px',
};

export function DashboardTemplate({ title, description, actions, moreActions, stats, primary, notice, secondary, recent }: DashboardTemplateProps) {
  const narrow = useMedia('(max-width: 767px)');
  const Link = useLinkComponent();
  const wide = useMedia('(min-width: 1280px)');
  const n = stats?.length ?? 0;
  // 숫자 카드 열 수 — 한 장만 아랫줄로 떨어지지 않게(3 + 1). 넷은 넓을 때 한 줄, 아니면 2 × 2
  const statCols = n > 4 ? 0 : n === 4 && !wide ? 2 : n;
  const recentHead = recent && <PageHeader level="section" as="h2" title={recent.title} actions={recent.action} />;
  const recentCard = ({ id, ...c }: CardProps & { id: string }) => <Card key={id} {...c} mediaHeight={narrow ? 112 : c.mediaHeight} />;

  return (
    <TemplatePage>
      <PageHeader title={title} description={description} actions={actions} moreActions={moreActions} />
      {narrow ? (
        <>
          {stats && stats.length > 0 && (
            <Card>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${stats.length}, 1fr)`, margin: '-4px -20px' }}>
                {stats.map((st, i) => (
                  <div key={i} style={{ padding: '0 12px', borderLeft: i ? '1px solid var(--color-line-neutral)' : undefined }}>
                    <div style={{ ...muted, fontSize: 12 }}>{st.label}</div>
                    <strong style={{ ...big, display: 'block', fontSize: 'var(--typography-heading3-font-size)', margin: '4px 0' }}>{st.value}</strong>
                    <div style={{ fontSize: 12, color: st.good ? 'var(--color-state-success)' : 'var(--color-label-alternative)' }}>{st.short ?? st.note}</div>
                  </div>
                ))}
              </div>
            </Card>
          )}
          {notice && (
            <Link href={notice.href ?? '#'} style={banner}>
              {notice.badge}
              <span style={{ flex: '1 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{notice.title}</span>
              <ChevronRightIcon size={18} />
            </Link>
          )}
          {primary}
          {secondary}
          {recent && (
            <Stack gap="sm">
              {recentHead}
              <div style={carousel}>
                {recent.items.map((d) => (
                  <div key={d.id} style={{ flex: '0 0 200px', scrollSnapAlign: 'start' }}>
                    {recentCard(d)}
                  </div>
                ))}
              </div>
            </Stack>
          )}
        </>
      ) : (
        <>
          {stats && stats.length > 0 && (
            <div style={statCols ? { display: 'grid', gridTemplateColumns: `repeat(${statCols}, minmax(0, 1fr))`, gap: 'var(--spacing-sm)', alignItems: 'start' } : row(220)}>
              {stats.map((st, i) => (
                <Card key={i}>
                  <span style={muted}>{st.label}</span>
                  <strong style={{ ...big, display: 'block' }}>{st.value}</strong>
                  {st.progress != null && <ProgressBar type="determinate" value={st.progress} aria-label={typeof st.label === 'string' ? st.label : undefined} />}
                  {st.note && <span style={{ ...muted, display: 'block', marginTop: st.progress != null ? 8 : 0, color: st.good ? 'var(--color-state-success)' : muted.color }}>{st.note}</span>}
                </Card>
              ))}
            </div>
          )}
          {(primary || notice || secondary) && (
            <div style={row(360)}>
              {primary}
              {(notice || secondary) && (
                <Stack gap="sm">
                  {notice && <Card title={notice.title} badge={notice.badge} description={notice.description} footer={notice.footer} />}
                  {secondary}
                </Stack>
              )}
            </div>
          )}
          {recent && (
            <Stack gap="sm">
              {recentHead}
              <div style={row(240)}>{recent.items.map((d) => <div key={d.id}>{recentCard(d)}</div>)}</div>
            </Stack>
          )}
        </>
      )}
    </TemplatePage>
  );
}
