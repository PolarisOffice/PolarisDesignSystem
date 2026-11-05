'use client';

import type { CSSProperties } from 'react';
import { AppShell, Button, Gnb, IconButton, LandingTemplate, Stack, StatusBadge, UserIcon } from '@polarisoffice/pds-react';

/**
 * 템플릿 · 랜딩(서비스 소개)
 * 앱 밖의 첫 페이지 — 첫 화면 · 기능 · 쓰는 법 · 자주 묻는 질문 · 마지막 행동 순서로 한 번 훑고 시작하게 한다.
 * 화면 틀 1(GNB, 메뉴는 이 페이지 안 구역으로 이동). 사내 서비스라 회사 계정으로 이미 들어와 있다(오른쪽 내 정보).
 * 배경은 단색 두 가지(바탕 · 옅은 회색 띠)뿐, 강조색은 버튼에만 — 그라데이션 · 색 그림자를 쓰지 않는다.
 */

/** 기능 아이콘 — 패키지에 없는 모양이라 여기서 그려요(24, 선 1.7) */
const Glyph = ({ d }: { d: string }) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const FEATURES = [
  { icon: <Glyph d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />, title: '알아서 나눠 정리', description: '참석자, 안건, 결정한 것, 할 일로 나눠서 써 줘요.' },
  { icon: <Glyph d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM8.5 12l2.5 2.5 4.5-5" />, title: '할 일까지 뽑아 줘요', description: '누가 언제까지 무엇을 할지 따로 모아 알려 줘요.' },
  { icon: <Glyph d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />, title: '팀 문서함에 바로 저장', description: '다 된 회의록은 팀 문서함에 들어가 누구나 찾아볼 수 있어요.' },
];
const STEPS = [
  { title: '녹음 파일 올리기', description: '회의를 녹음한 파일이나 화상 회의 녹화본을 올려요.' },
  { title: '정리된 내용 확인', description: '나눠 정리된 회의록을 보고 틀린 곳만 고쳐요.' },
  { title: '팀에 공유', description: '참석자에게 알림이 가고, 할 일은 각자 목록에 들어가요.' },
];
const FAQ = [
  { question: '어떤 파일을 올릴 수 있나요?', answer: 'mp3, m4a, wav 녹음 파일과 mp4 녹화본을 올릴 수 있어요. 한 번에 2시간까지예요.' },
  { question: '회의 내용이 밖으로 나가지 않나요?', answer: '회사 안 서버에서만 처리하고, 정리가 끝나면 녹음 파일은 지워요.' },
  { question: '틀리게 정리되면 어떻게 하나요?', answer: '회의록 화면에서 바로 고칠 수 있어요.' },
  { question: '누가 볼 수 있나요?', answer: '참석자와 같은 팀 사람만 볼 수 있어요. 공유하면 다른 사람에게도 열 수 있어요.' },
];

const grid = (min: number, gap = 'var(--spacing-xl)'): CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap });

/**
 * 첫 화면의 서비스 화면 자리 — 실제로는 서비스 화면 캡처(<img>)를 넣어요.
 * 템플릿은 화면 틀(메뉴 줄 · 왼쪽 메뉴 · 카드)만 회색 면으로 그려 둔다.
 */
function ProductShot() {
  const block = (h: number, extra?: CSSProperties): CSSProperties => ({ height: h, borderRadius: 8, background: 'var(--color-fill-normal)', ...extra });
  return (
    <div
      role="img"
      aria-label="회의록 정리 화면"
      style={{
        width: '100%',
        maxWidth: 1120,
        marginInline: 'auto',
        borderRadius: 16,
        border: '1px solid var(--color-line-neutral)',
        background: 'var(--color-background-base)',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden',
      }}
    >
      <div style={{ height: 48, borderBottom: '1px solid var(--color-line-neutral)' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24, padding: 24, minHeight: 360 }}>
        <Stack gap="xs">
          {[1, 2, 3, 4].map((i) => <div key={i} style={block(28, { opacity: i === 1 ? 1 : 0.6 })} />)}
        </Stack>
        <Stack gap="md">
          <div style={block(32, { width: '40%' })} />
          <div style={grid(160, 'var(--spacing-sm)')}>
            {[1, 2, 3].map((i) => <div key={i} style={block(96)} />)}
          </div>
          <div style={block(180)} />
        </Stack>
      </div>
    </div>
  );
}

export default function LandingScreen() {
  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>회의록 정리</span>}
          items={[{ label: '기능', href: '#features' }, { label: '쓰는 법', href: '#steps' }, { label: '자주 묻는 질문', href: '#faq' }]}
          actions={<IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />}
        />
      }
    >
      <LandingTemplate
        hero={{
          badge: <StatusBadge tone="info">사내 새 서비스</StatusBadge>,
          title: '회의록, 이제 5분이면 끝나요',
          description: '녹음 파일만 올리면 참석자, 안건, 결정한 것을 나눠 정리해 줘요. 다 된 회의록은 팀 문서함에 바로 저장돼요.',
          actions: (
            <>
              <Button size={48}>시작하기</Button>
              <Button size={48} variant="default">쓰는 법 보기</Button>
            </>
          ),
          media: <ProductShot />,
        }}
        features={{ title: '회의록 쓰는 시간을 줄여 줘요', description: '정리는 맡기고, 확인과 결정에만 시간을 쓰세요.', items: FEATURES }}
        steps={{ title: '이렇게 써요', items: STEPS }}
        faq={{ title: '자주 묻는 질문', items: FAQ }}
        cta={{ title: '다음 회의부터 써 보세요', description: '따로 설치할 것 없이, 지금 쓰는 회사 계정으로 바로 시작해요.', action: <Button size={48}>시작하기</Button> }}
        footer={{ start: '회의록 정리 · 폴라리스오피스', end: '문의하기 · 이용 안내' }}
      />
    </AppShell>
  );
}
