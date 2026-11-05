'use client';

import { PageHeader } from '../../components/page-header/index.js';
import { BOX, Rows, TemplatePage, TemplateSection } from '../page.js';

import type { ReactNode } from 'react';
import type { TemplateRow } from '../types.js';

export interface SettingsTemplateGroup {
  title: ReactNode;
  /**
   * 설정 줄 — trailing 에 Toggle · SegmentControl(size sm) · Select(size sm), 이동하는 줄은 chevron + href.
   * Select 는 width 를 꼭 준다(예: 128) — 기본 폭이 100% 라 줄 오른쪽에서 쪼그라든다
   */
  rows: TemplateRow[];
}

/**
 * 설정 템플릿 — 바꾸면 바로 적용되는 항목을 묶어 보여 주는 화면. 저장 버튼이 없다.
 * 머리 → 묶음들(묶음 제목 + 줄 상자, 48 간격). 폭은 좁게(720).
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface SettingsTemplateProps {
  /** 화면 제목. 예: "설정" */
  title: ReactNode;
  /** 예: "바꾸면 바로 적용돼요." */
  description?: ReactNode;
  groups: SettingsTemplateGroup[];
}

export function SettingsTemplate({ title, description, groups }: SettingsTemplateProps) {
  return (
    <TemplatePage size="sm" gap="3xl">
      <PageHeader title={title} description={description} />
      {groups.map((g, i) => (
        <TemplateSection key={i} title={g.title}>
          <div style={BOX}>
            <Rows rows={g.rows} />
          </div>
        </TemplateSection>
      ))}
    </TemplatePage>
  );
}
