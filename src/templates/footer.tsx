'use client';

import type { CSSProperties } from 'react';
import { AppShell, Container, FooterTemplate, Gnb, IconButton, Stack, UserIcon } from '@polarisoffice/pds-react';

/**
 * 템플릿 · 푸터(바닥)
 * 화면 맨 아래 회사 정보와 링크. 회사 정보형(약관 · 사업자 정보 · 저작권)과 링크 묶음형(서비스 · 지원 · 회사 열) 두 모양.
 * 화면 틀 1(GNB). 본문은 회색 자리 견본이고, 본문이 짧아도 바닥이 화면 아래에 붙게 본문 칸이 남은 높이를 채운다.
 * 로고가 있는 서비스는 brand 에 로고를 넣고(두 모양 다), 없으면 서비스 이름 글자만 넣는다.
 */

/** 폴라리스오피스 가로형 로고 — 라이트 · 다크 두 장을 html[data-theme] 로 바꿔 보인다 */
const LOGO_DIR = '/brand-assets/logos/po-2026/화면용';
function PolarisLogo() {
  const img = { height: 20, width: 'auto', display: 'block' } as const;
  return (
    <span style={{ display: 'inline-flex' }}>
      <style>{`.footer-logo-dark{display:none!important}html[data-theme=dark] .footer-logo-light{display:none!important}html[data-theme=dark] .footer-logo-dark{display:block!important}`}</style>
      <img className="footer-logo-light" src={encodeURI(`${LOGO_DIR}/화면용_가로형.svg`)} alt="폴라리스오피스" style={img} />
      <img className="footer-logo-dark" src={encodeURI(`${LOGO_DIR}/화면용_가로형_어두운배경용.svg`)} alt="폴라리스오피스" style={img} />
    </span>
  );
}

const LEGAL = [
  { label: '이용약관', href: '#terms' },
  { label: '개인정보처리방침', href: '#privacy', strong: true },
  { label: '고객센터', href: '#help' },
];
const INFO = ['(주)폴라리스오피스', '대표 OOO', '사업자등록번호 000-00-00000', '서울특별시 OO구 OO로 00', '문의 help@example.com'];
const COPYRIGHT = '© Polaris Office Corp. All rights reserved.';

const GROUPS = [
  { title: '서비스', links: [{ label: '기능', href: '#features' }, { label: '쓰는 법', href: '#steps' }, { label: '자주 묻는 질문', href: '#faq' }] },
  { title: '지원', links: [{ label: '이용 안내', href: '#guide' }, { label: '문의하기', href: '#contact' }, { label: '새 소식', href: '#news' }] },
  { title: '회사', links: [{ label: '폴라리스오피스', href: '#company' }, { label: '채용', href: '#careers' }, { label: '보안 정책', href: '#security' }] },
];

/** 본문 자리 견본 — 실제 화면 내용이 들어가는 곳 */
function BodyPlaceholder() {
  const block = (h: number, extra?: CSSProperties): CSSProperties => ({ height: h, borderRadius: 8, background: 'var(--color-fill-normal)', ...extra });
  return (
    <div aria-hidden>
      <Container size="lg" style={{ paddingBlock: 'var(--spacing-3xl)' }}>
        <Stack gap="md">
          <div style={block(32, { width: '40%' })} />
          <div style={block(200)} />
          <div style={block(120)} />
        </Stack>
      </Container>
    </div>
  );
}

export default function FooterScreen({ state = 'company' }: { state?: string }) {
  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>회의록 정리</span>}
          items={[{ label: '홈', href: '#', active: true }, { label: '회의록', href: '#' }, { label: '이용 안내', href: '#' }]}
          actions={<IconButton size={32} aria-label="내 정보" icon={<UserIcon />} />}
        />
      }
    >
      {/* 본문이 짧아도 바닥이 화면 아래에 붙게 — 남은 높이(화면 - GNB 56)를 채운다 */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100dvh - 56px)' }}>
        <div style={{ flex: '1 0 auto' }}>
          <BodyPlaceholder />
        </div>
        {state === 'links' ? (
          <FooterTemplate
            brand={<PolarisLogo />}
            description="문서를 만들고 함께 고치는 오피스 서비스예요."
            groups={GROUPS}
            links={LEGAL.slice(0, 2)}
            copyright={COPYRIGHT}
          />
        ) : (
          <FooterTemplate brand={<PolarisLogo />} links={LEGAL} info={INFO} copyright={COPYRIGHT} />
        )}
      </div>
    </AppShell>
  );
}
