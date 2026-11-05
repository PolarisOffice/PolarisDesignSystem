'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import DocThumb from '@/components/docs/DocThumb';

import { ActionBar, Button, CalendarIcon, Card, Container, DownloadIcon, FilterIcon, FormField, Gnb, IconButton, Inline, InputField, ListRow, Lnb, MoreIcon, PageHeader, SearchIcon, Stack, StatusBadge, Textarea, Toggle, UserIcon } from '@polarisoffice/pds-react';

/**
 * 가이드 견본용 — 2026-10-26 신설 컴포넌트. 견본 칸은 children·title 을 주지 않으므로
 * 실제 쓰임 한 벌을 그려 등록한다.
 */
export function TextareaDemo() {
  const [value, setValue] = useState('');
  return (
    <div style={{ width: 320 }}>
      <Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  );
}

export function FormFieldDemo() {
  return (
    <Stack gap="sm" style={{ width: 320 }}>
      <FormField label="이름" required helper="실명으로 적어 주세요.">
        <InputField size="md" placeholder="홍길동" />
      </FormField>
      <FormField label="이메일" required error="이메일 형식이 아니에요.">
        <InputField size="md" defaultValue="name@" />
      </FormField>
    </Stack>
  );
}

export function PageHeaderDemo() {
  return (
    <div style={{ width: '100%', minWidth: 480 }}>
      <PageHeader
        title="사용자 관리"
        description="회사 구성원의 권한과 사용량을 관리해요."
        actions={
          <>
            <Button variant="default" size={40}>내보내기</Button>
            <Button size={40}>구성원 추가</Button>
          </>
        }
      />
    </div>
  );
}

export function StackDemo() {
  return (
    <Container size="sm" style={{ outline: '1px dashed var(--color-line-normal)' }}>
      <Stack gap="lg">
        <PageHeader level="section" title="알림 설정" />
        <Inline gap="2xs">
          <Button variant="default" size={32}>취소</Button>
          <Button size={32}>저장</Button>
        </Inline>
      </Stack>
    </Container>
  );
}

/** 2.0.0 신설 — Status Badge · List Row · Action Bar 견본 */
export function StatusBadgeDemo() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <StatusBadge>대기</StatusBadge>
      <StatusBadge tone="info">진행 중</StatusBadge>
      <StatusBadge tone="success">완료</StatusBadge>
      <StatusBadge tone="warning">확인 필요</StatusBadge>
      <StatusBadge tone="error">오류</StatusBadge>
    </div>
  );
}

export function ListRowDemo() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ width: 400, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' }}>
      <ListRow leading={<UserIcon size={24} />} title="계정" description="이름과 이메일을 바꿔요" chevron onClick={() => {}} />
      <ListRow title="언어" trailing="한국어" />
      <ListRow title="알림 받기" trailing={<Toggle checked={on} onChange={setOn} aria-label="알림 받기" />} />
    </div>
  );
}

/** 2.0.0 신설 — Card 견본(파일 카드 + 고르는 카드) */
export function CardDemo() {
  const [picked, setPicked] = useState<'minutes' | 'weekly'>('minutes');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 240px)', gap: 16 }}>
      <Card media={<DocThumb kind="slide" />} isNew title="하반기 사업 계획.pptx" description="김하늘 · 10분 전" action={<IconButton size={28} icon={<MoreIcon size={18} />} aria-label="더보기" />} />
      <Card isNew title="11월 장비 구매 요청" description="박서준 · 어제" action={<IconButton size={28} icon={<MoreIcon size={18} />} aria-label="더보기" />} />
      <Card selected={picked === 'minutes'} onClick={() => setPicked('minutes')} title="회의록" description="참석자와 결정한 것" />
      <Card selected={picked === 'weekly'} onClick={() => setPicked('weekly')} title="주간 보고" description="한 일과 할 일" />
    </div>
  );
}

export function ActionBarDemo() {
  return (
    <div style={{ width: '100%', minWidth: 480 }}>
      <ActionBar message="저장하지 않은 변경이 있어요">
        <Button variant="default">취소</Button>
        <Button>저장</Button>
      </ActionBar>
    </div>
  );
}

/** 2.0.0 신설 — GNB · LNB 견본 */
const brand = (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    <span aria-hidden style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--color-accent-normal)' }} />
    업무 지원
  </span>
);

export function GnbDemo() {
  const [cur, setCur] = useState(1);
  return (
    <div style={{ width: '100%', minWidth: 640 }}>
      <Gnb
        sticky={false}
        brand={brand}
        items={['홈', '신청', '결재', '관리'].map((label, i) => ({ label, active: i === cur, onClick: () => setCur(i) }))}
        actions={<><IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} /><IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} /></>}
      />
    </div>
  );
}

export function LnbDemo() {
  const [cur, setCur] = useState('장비 대여');
  const [collapsed, setCollapsed] = useState(false);
  const item = (label: string, icon: ReactNode) => ({ label, icon, active: cur === label, onClick: () => setCur(label) });
  return (
    <div style={{ height: 420, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' }}>
      <Lnb
        variant="icon"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sections={[
          { label: '신청', items: [item('휴가 신청', <CalendarIcon />), item('장비 대여', <DownloadIcon />)] },
          { label: '관리', items: [item('결재함', <FilterIcon />), item('사용자', <UserIcon />)] },
        ]}
      />
    </div>
  );
}
