import { Container, Stack } from '../../components/stack/index.js';

import type { CSSProperties, ReactNode } from 'react';

/** 구역 위아래 여백 — 앱 화면의 큰 구역(48)보다 넓게. ponytail: 아직 Spacing 토큰에 없는 값이라 숫자로 둔다, 규칙이 정해지면 토큰으로 */
const BAND = 96;

/** 토큰 이름을 문자열로 조립하지 않는다 — pds.md 생성기가 쓰인 토큰을 글자 그대로 찾는다 */
const TYPE = {
  display: ['var(--typography-display-font-size)', 'var(--typography-display-line-height)'],
  title: ['var(--typography-title-font-size)', 'var(--typography-title-line-height)'],
  heading1: ['var(--typography-heading1-font-size)', 'var(--typography-heading1-line-height)'],
  heading4: ['var(--typography-heading4-font-size)', 'var(--typography-heading4-line-height)'],
} as const;
const heading = (size: keyof typeof TYPE): CSSProperties => ({
  margin: 0,
  fontSize: TYPE[size][0],
  lineHeight: TYPE[size][1],
  fontWeight: 700,
  color: 'var(--color-label-normal)',
});
const muted = (size = 14): CSSProperties => ({ margin: 0, fontSize: size, lineHeight: 1.6, color: 'var(--color-label-alternative)' });
const grid = (min: number, gap = 'var(--spacing-xl)'): CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap });

function Band({ id, gray, title, description, children }: { id?: string; gray?: boolean; title: ReactNode; description?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} style={{ paddingBlock: BAND, background: gray ? 'var(--color-fill-neutral)' : undefined }}>
      <Container size="lg">
        <Stack gap="3xl">
          <Stack gap="xs" align="center" style={{ textAlign: 'center' }}>
            <h2 style={heading('title')}>{title}</h2>
            {description && <p style={muted(16)}>{description}</p>}
          </Stack>
          {children}
        </Stack>
      </Container>
    </section>
  );
}

interface LandingBand<Item> {
  title: ReactNode;
  description?: ReactNode;
  items: Item[];
}

/**
 * 랜딩(서비스 소개) 템플릿 — 앱 밖의 첫 페이지. 첫 화면 → 기능 → 쓰는 법(회색 띠) → 자주 묻는 질문 → 마지막 행동(회색 띠) → 바닥.
 * 배경은 단색 두 가지(바탕 · 옅은 회색 띠)뿐, 강조색은 버튼에만. 없는 구역은 값을 안 주면 빠진다.
 * 화면 틀(GNB)은 들어 있지 않다 — AppShell(gnb 만) 안에 넣어 쓴다.
 */
export interface LandingTemplateProps {
  hero: {
    /** 제목 위 배지. 예: <StatusBadge tone="info">사내 새 서비스</StatusBadge> */
    badge?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    /** 버튼 48 둘까지(주 버튼은 하나) */
    actions?: ReactNode;
    /** 아래 서비스 화면 자리 — 화면 캡처 <img> (최대 폭 1120, 모서리 16 · 그림자 lg 를 직접) */
    media?: ReactNode;
  };
  /** 기능 — 아이콘(24) · 제목 · 설명 */
  features?: LandingBand<{ icon?: ReactNode; title: ReactNode; description?: ReactNode }>;
  /** 쓰는 법 — 번호가 붙는 단계 */
  steps?: LandingBand<{ title: ReactNode; description?: ReactNode }>;
  /** 자주 묻는 질문 — 펼쳐 둔다, 넓어도 2열 */
  faq?: LandingBand<{ question: ReactNode; answer: ReactNode }>;
  /** 마지막 행동 */
  cta?: { title: ReactNode; description?: ReactNode; action: ReactNode };
  /** 바닥 왼쪽 · 오른쪽 한 줄 */
  footer?: { start: ReactNode; end?: ReactNode };
}

export function LandingTemplate({ hero, features, steps, faq, cta, footer }: LandingTemplateProps) {
  return (
    <>
      <section style={{ paddingBlock: `${BAND}px var(--spacing-4xl)` }}>
        <Container size="lg">
          <Stack gap="lg" align="center" style={{ textAlign: 'center' }}>
            {hero.badge}
            <h1 style={heading('display')}>{hero.title}</h1>
            {hero.description && <p style={{ ...muted(18), maxWidth: 560 }}>{hero.description}</p>}
            {hero.actions && <div style={{ display: 'flex', gap: 'var(--spacing-2xs)', flexWrap: 'wrap', justifyContent: 'center' }}>{hero.actions}</div>}
          </Stack>
          {hero.media && <div style={{ marginTop: 'var(--spacing-3xl)' }}>{hero.media}</div>}
        </Container>
      </section>

      {features && (
        <Band id="features" title={features.title} description={features.description}>
          <div style={grid(240)}>
            {features.items.map((f, i) => (
              <Stack key={i} gap="sm">
                {f.icon && (
                  <span style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, borderRadius: 12, background: 'var(--color-fill-normal)', color: 'var(--color-label-normal)' }}>{f.icon}</span>
                )}
                <Stack gap="3xs">
                  <h3 style={heading('heading4')}>{f.title}</h3>
                  {f.description && <p style={muted()}>{f.description}</p>}
                </Stack>
              </Stack>
            ))}
          </div>
        </Band>
      )}

      {steps && (
        <Band id="steps" gray title={steps.title} description={steps.description}>
          <ol style={{ ...grid(240), listStyle: 'none', margin: 0, padding: 0 }}>
            {steps.items.map((s, i) => (
              <li key={i} style={{ padding: 24, borderRadius: 12, background: 'var(--color-background-base)' }}>
                <Stack gap="sm">
                  <span style={{ display: 'grid', placeItems: 'center', width: 32, height: 32, borderRadius: '50%', background: 'var(--color-fill-normal)', fontSize: 14, fontWeight: 500, color: 'var(--color-label-normal)' }}>
                    {i + 1}
                  </span>
                  <Stack gap="3xs">
                    <h3 style={heading('heading4')}>{s.title}</h3>
                    {s.description && <p style={muted()}>{s.description}</p>}
                  </Stack>
                </Stack>
              </li>
            ))}
          </ol>
        </Band>
      )}

      {faq && (
        <Band id="faq" title={faq.title} description={faq.description}>
          {/* 넓어도 2열까지 — 칸 최소 폭을 (전체 - 사이) / 2 와 320 중 큰 값으로 */}
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(max(320px, calc((100% - 48px) / 2)), 1fr))', gap: 'var(--spacing-2xl) var(--spacing-3xl)', margin: 0 }}>
            {faq.items.map((f, i) => (
              <div key={i}>
                <dt style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 700, color: 'var(--color-label-normal)' }}>{f.question}</dt>
                <dd style={{ ...muted(), marginTop: 'var(--spacing-2xs)', marginInlineStart: 0 }}>{f.answer}</dd>
              </div>
            ))}
          </dl>
        </Band>
      )}

      {cta && (
        <section style={{ paddingBlock: 80, background: 'var(--color-fill-neutral)' }}>
          <Container size="lg">
            <Stack gap="lg" align="center" style={{ textAlign: 'center' }}>
              <Stack gap="2xs" align="center">
                <h2 style={heading('heading1')}>{cta.title}</h2>
                {cta.description && <p style={muted(16)}>{cta.description}</p>}
              </Stack>
              {cta.action}
            </Stack>
          </Container>
        </section>
      )}

      {footer && (
        <footer style={{ borderTop: '1px solid var(--color-line-neutral)', paddingBlock: 'var(--spacing-xl)' }}>
          <Container size="lg">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--spacing-sm)', flexWrap: 'wrap', fontSize: 12, color: 'var(--color-label-alternative)' }}>
              <span>{footer.start}</span>
              {footer.end && <span>{footer.end}</span>}
            </div>
          </Container>
        </footer>
      )}
    </>
  );
}
