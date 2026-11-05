'use client';

import type { ReactNode } from 'react';
import { AppShell, Button, Gnb, IconButton, ResultTemplate, SearchIcon, UserIcon } from '@polarisoffice/pds-react';

/**
 * 템플릿 · 완료 · 오류
 * 무엇이 일어났는지와 다음에 할 일을 화면 가운데 한 줄로 알려 주는 화면 — 신청 완료 · 권한 없음 · 페이지 없음 · 점검 중.
 * 넷 다 아이콘 · 제목 · 설명 · 버튼 순서가 같다. 완료만 초록 아이콘과 요약을 두고, 나머지는 회색 아이콘.
 * 화면 틀 1(GNB). 실제 앱에서는 state 대신 라우트(완료 페이지 · not-found · 권한 검사 · 점검 응답)가 고른다.
 */

/** 화면 아이콘 — 패키지에 없는 모양이라 여기서 그려요(32, 선 1.7) */
const Glyph = ({ d }: { d: string }) => (
  <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const CIRCLE = 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z';
const ICON = {
  check: <Glyph d={`${CIRCLE}M8.5 12l2.5 2.5 4.5-5`} />,
  alert: <Glyph d={`${CIRCLE}M12 8v4.5M12 16h.01`} />,
  fileX: <Glyph d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M9.5 12.5l5 5M14.5 12.5l-5 5" />,
  tool: <Glyph d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
};

type Screen = {
  icon: ReactNode;
  /** 완료만 초록, 나머지는 회색 — 오류 화면을 빨갛게 칠해 겁주지 않는다 */
  success?: boolean;
  title: string;
  desc: string;
  summary?: [string, string][];
  actions: ReactNode;
};

const SCREENS = {
  done: {
    icon: ICON.check,
    success: true,
    title: '장비 대여 신청을 보냈어요',
    desc: '결재가 끝나면 알림으로 알려 드려요. 보통 하루 안에 끝나요.',
    summary: [['신청 번호', 'REQ-2026-1102'], ['대여 장비', '노트북 1대'], ['결재자', '김하늘 팀장']],
    actions: (
      <>
        <Button variant="default">신청 내역 보기</Button>
        <Button>처음으로</Button>
      </>
    ),
  },
  forbidden: {
    icon: ICON.alert,
    title: '이 화면을 볼 수 있는 권한이 없어요',
    desc: '관리자에게 권한을 요청하거나, 권한이 있는 계정으로 들어와 주세요.',
    actions: (
      <>
        <Button variant="default">이전으로</Button>
        <Button>권한 요청하기</Button>
      </>
    ),
  },
  notfound: {
    icon: ICON.fileX,
    title: '찾는 페이지가 없어요',
    desc: '주소가 바뀌었거나 지워진 페이지예요. 주소를 다시 확인해 주세요.',
    actions: <Button>홈으로</Button>,
  },
  maintenance: {
    icon: ICON.tool,
    title: '지금은 점검 중이에요',
    desc: '11월 2일(일) 오전 6시부터 다시 쓸 수 있어요. 저장해 둔 문서는 그대로 있어요.',
    actions: <Button variant="default" onClick={() => location.reload()}>새로 고침</Button>,
  },
} satisfies Record<string, Screen>;

export type ResultTemplateState = keyof typeof SCREENS;

export default function ResultScreen({ state = 'done' }: { state?: ResultTemplateState }) {
  const s: Screen = SCREENS[state] ?? SCREENS.done;
  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>업무 지원</span>}
          items={[{ label: '홈', href: '#' }, { label: '신청', href: '#', active: true }, { label: '결재', href: '#' }, { label: '관리', href: '#' }]}
          actions={
            <>
              <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
            </>
          }
        />
      }
    >
      <ResultTemplate
        tone={s.success ? 'success' : 'neutral'}
        icon={s.icon}
        title={s.title}
        description={s.desc}
        summary={s.summary?.map(([title, trailing]) => ({ title, trailing }))}
        actions={s.actions}
      />
    </AppShell>
  );
}
