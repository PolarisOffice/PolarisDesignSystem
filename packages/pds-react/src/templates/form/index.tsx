'use client';

import { ActionBar } from '../../components/action-bar/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { Stack } from '../../components/stack/index.js';
import { SideCards, TemplatePage, TemplateSection } from '../page.js';

import type { ReactNode } from 'react';
import type { PageHeaderMoreAction } from '../../components/page-header/types.js';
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
export interface FormTemplateProps extends Omit<TemplateHeaderProps, 'actions'> {
  /** 구역들. 항목은 FormField 로 감싼다 — 날짜는 InputField type="date" 대신 DatePicker, 기간은 DatePicker mode="range" 하나. 값 고르기는 짧은 선택지 2~4개면 SegmentControl(폼 안 기본 outlined), 설명이 필요하거나 안 고른 상태가 필요하거나 5개 이상이면 RadioGroup */
  sections: FormTemplateSection[];
  /**
   * 제목 옆 보조 동작 — 삭제 · 불러오기처럼 가끔 쓰는 동작. 넓은 화면은 제목 오른쪽 버튼, 좁은 화면은 ⋯ 메뉴로 접힌다.
   * 삭제는 눌렀을 때 확인 Popup 을 띄운다. 버튼 줄 왼쪽(actionMessage)에 버튼을 두지 않는다 — 좁은 화면에서 숨겨진다
   */
  moreActions?: PageHeaderMoreAction[];
  /** 맨 아래 버튼 줄. 예: <><Button variant="default">취소</Button><Button>신청하기</Button></> */
  actions: ReactNode;
  /** 버튼 줄 왼쪽 안내 문구. 예: "고쳐야 할 칸이 2개 있어요". 좁은 화면에서는 숨겨지므로 버튼을 두지 않는다 */
  actionMessage?: ReactNode;
  /** 옆 칸 카드(신청 요약 등) */
  side?: TemplateSideCard[];
}

export function FormTemplate({ title, description, moreActions, sections, actions, actionMessage, side }: FormTemplateProps) {
  return (
    <TemplatePage size="sm" gap="3xl" aside={side?.length ? <SideCards cards={side} /> : undefined}>
      <PageHeader title={title} description={description} moreActions={moreActions} />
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
