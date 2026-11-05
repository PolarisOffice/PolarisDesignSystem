'use client';

import {
  AppShell,
  Button,
  Gnb,
  IconButton,
  Lnb,
  SearchIcon,
  StatusBadge,
  UserIcon,
  DetailTemplate,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 상세
 * 한 건을 자세히 보고 처리하는 화면(신청 · 문서 · 주문 한 건). 옆에는 결재선과 이력을 둔다.
 * 화면 틀 2(GNB + 왼쪽 LNB). 데이터는 지어낸 견본이다.
 */

const APPROVERS = [
  { name: '김하늘', role: '신청자', tone: 'success', state: '신청' },
  { name: '박서연', role: '팀장', tone: 'info', state: '결재 중' },
  { name: '최민준', role: '총무', tone: 'neutral', state: '대기' },
] as const;

const HISTORY = [
  { title: '팀장에게 결재 요청', date: '2026.10.28 14:20' },
  { title: '신청서 제출', date: '2026.10.28 14:18' },
];

export default function DetailScreen() {
  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>업무 지원</span>}
          actions={
            <>
              <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
            </>
          }
        />
      }
      lnb={
        <Lnb
          sections={[
            { label: '업무', items: [{ label: '대시보드', href: '#' }, { label: '신청 내역', href: '#' }, { label: '결재함', href: '#', active: true }] },
            { label: '관리', items: [{ label: '구성원', href: '#' }, { label: '팀', href: '#' }, { label: '권한', href: '#' }, { label: '설정', href: '#' }] },
          ]}
        />
      }
    >
      <DetailTemplate
        title="노트북 대여 신청"
        status={<StatusBadge tone="info">결재 중</StatusBadge>}
        meta="김하늘 · 2026.10.28 신청"
        actions={
          <>
            <Button variant="default">반려</Button>
            <Button>승인</Button>
          </>
        }
        sections={[
          {
            title: '신청 내용',
            rows: [
              { title: '장비', trailing: '노트북 · MacBook Pro 14' },
              { title: '대여 기간', trailing: '2026.11.03 ~ 2026.11.14 (12일)' },
              { title: '받는 곳', trailing: '사무실 3층 총무팀' },
              { title: '연락처', trailing: '010-1234-5678' },
            ],
          },
          {
            title: '사유',
            rows: [{ title: '외부 고객사 시연', description: '11월 첫째 주부터 2주 동안 고객사에 상주하며 시연용으로 써요. 개인 장비로는 보안 프로그램을 설치할 수 없어요.' }],
          },
        ]}
        side={[
          { title: '결재선', rows: APPROVERS.map((a) => ({ leading: <UserIcon size={24} />, title: a.name, description: a.role, trailing: <StatusBadge tone={a.tone}>{a.state}</StatusBadge> })) },
          { title: '이력', rows: HISTORY.map((h) => ({ title: h.title, description: h.date })) },
        ]}
      />
    </AppShell>
  );
}
