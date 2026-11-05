'use client';

import { Inline } from '../../components/stack/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { BOX, Rows, SideCards, TemplatePage, TemplateSection } from '../page.js';

import type { ReactNode } from 'react';
import type { TemplateHeaderProps, TemplateRow, TemplateSideCard } from '../types.js';

export interface DetailTemplateSection {
  title: ReactNode;
  /** 정보 줄(왼쪽 항목 이름, 오른쪽 값). 긴 글은 description 에 */
  rows?: TemplateRow[];
  /** rows 대신 자유 내용 */
  children?: ReactNode;
}

/**
 * 상세 템플릿 — 한 건을 자세히 보고 처리하는 화면(신청 · 문서 · 주문 한 건).
 * 머리(제목 + 상태 · 정보 한 줄 + 처리 버튼) → 구역들(48 간격), 옆 칸에 결재선 · 이력 같은 카드.
 * 폭: 옆 칸이 있으면 본문 720 + 옆 320, 없으면 본문 720 — 옆 칸 유무와 상관없이 본문 칸이 같다.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface DetailTemplateProps extends TemplateHeaderProps {
  /** 제목 아래 상태 배지. 예: <StatusBadge tone="info">결재 중</StatusBadge> */
  status?: ReactNode;
  /** 상태 옆 한 줄 정보. 예: "김하늘 · 2026.10.28 신청". description 을 주면 status · meta 대신 그것을 쓴다 */
  meta?: ReactNode;
  sections: DetailTemplateSection[];
  /** 옆 칸 카드들(결재선 · 이력). 좁은 화면에서는 본문 아래로 내려간다 */
  side?: TemplateSideCard[];
}

export function DetailTemplate({ title, description, status, meta, actions, moreActions, sections, side }: DetailTemplateProps) {
  const desc =
    description ??
    (status || meta ? (
      <Inline as="span" gap="2xs" align="center">
        {status}
        {meta && <span>{meta}</span>}
      </Inline>
    ) : undefined);
  return (
    <TemplatePage size="sm" gap="3xl" aside={side?.length ? <SideCards cards={side} /> : undefined}>
      <PageHeader title={title} description={desc} actions={actions} moreActions={moreActions} />
      {sections.map((s, i) => (
        <TemplateSection key={i} title={s.title}>
          {s.rows ? <div style={BOX}><Rows rows={s.rows} /></div> : s.children}
        </TemplateSection>
      ))}
    </TemplatePage>
  );
}
