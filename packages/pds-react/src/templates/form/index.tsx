'use client';

import { ActionBar } from '../../components/action-bar/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { Stack } from '../../components/stack/index.js';
import { SideCards, TemplatePage, TemplateSection } from '../page.js';

import type { ReactNode } from 'react';
import type { TemplateHeaderProps, TemplateSideCard } from '../types.js';

export interface FormTemplateSection {
  title: ReactNode;
  /** 입력 항목들 — <FormField> 를 차례로. 항목 사이 16 은 템플릿이 둔다 */
  children: ReactNode;
}

/**
 * 입력 폼 템플릿 — 정보를 적어 보내는 화면(신청 · 등록 · 수정).
 * 머리 → 구역들(구역 제목 + 입력 항목, 48 간격) → 맨 아래 버튼 줄(화면 아래 붙음). 옆 칸에 요약 카드.
 * 폭: 옆 칸이 있으면 본문 720 + 옆 320, 없으면 본문 720(폼 · 문서 폭). 입력칸이 화면 끝까지 늘어나지 않는다.
 * 바로 적용되는 설정은 이 템플릿이 아니라 설정 템플릿을 쓴다.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface FormTemplateProps extends Omit<TemplateHeaderProps, 'actions' | 'moreActions'> {
  sections: FormTemplateSection[];
  /** 맨 아래 버튼 줄. 예: <><Button variant="default">취소</Button><Button>신청하기</Button></> */
  actions: ReactNode;
  /** 버튼 줄 왼쪽 안내. 예: "고쳐야 할 칸이 2개 있어요" */
  actionMessage?: ReactNode;
  /** 옆 칸 카드(신청 요약 등) */
  side?: TemplateSideCard[];
}

export function FormTemplate({ title, description, sections, actions, actionMessage, side }: FormTemplateProps) {
  return (
    <TemplatePage size="sm" gap="3xl" aside={side?.length ? <SideCards cards={side} /> : undefined}>
      <PageHeader title={title} description={description} />
      {sections.map((s, i) => (
        <TemplateSection key={i} title={s.title} gap="lg">
          <Stack gap="sm">{s.children}</Stack>
        </TemplateSection>
      ))}
      <ActionBar sticky message={actionMessage}>
        {actions}
      </ActionBar>
    </TemplatePage>
  );
}
