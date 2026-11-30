import { Container, Inline, Stack } from '../../components/stack/index.js';

import type { CSSProperties, ReactNode } from 'react';

export interface FooterTemplateLink {
  label: ReactNode;
  href: string;
  /** 굵게 — 개인정보처리방침처럼 눈에 띄어야 하는 링크 하나에만 */
  strong?: boolean;
}

/** 링크 묶음 한 열 — 제목 + 링크 몇 개 */
export interface FooterTemplateGroup {
  title: ReactNode;
  links: FooterTemplateLink[];
}

/**
 * 바닥(푸터) 템플릿 — 화면 맨 아래 회사 정보 · 링크.
 * `groups` 가 있으면 링크 묶음형(왼쪽 서비스 · 오른쪽 링크 열, 아래 줄에 저작권 · 약관),
 * 없으면 회사 정보형(서비스 → 약관 링크 → 회사 정보 → 저작권을 위에서 아래로). 없는 줄은 값을 안 주면 빠진다.
 * 바탕은 화면과 같은 흰 바탕에 위쪽 선 하나 — 색 띠로 칠하지 않는다. 화면 틀은 들어 있지 않다 — AppShell 본문 맨 아래에 둔다.
 */
export interface FooterTemplateProps {
  /** 로고가 있는 서비스는 로고(<img> 높이 20), 없으면 서비스 이름 글자 — 글자는 16 · Bold 로 그린다 */
  brand?: ReactNode;
  /** 서비스 한 줄 소개 — 링크 묶음형의 서비스 아래 */
  description?: ReactNode;
  /** 링크 묶음 열 — 주면 링크 묶음형, 넓어도 4열까지 권장 */
  groups?: FooterTemplateGroup[];
  /** 약관 · 고객센터 같은 한 줄 링크 */
  links?: FooterTemplateLink[];
  /** 회사 정보 — 항목마다 세로선으로 나눈다. 예: ['(주)폴라리스오피스', '대표 OOO', '사업자등록번호 000-00-00000'] */
  info?: ReactNode[];
  /** 저작권. 예: © Polaris Office Corp. */
  copyright?: ReactNode;
}

const text = (size: number, color: string, weight = 400): CSSProperties => ({ margin: 0, fontSize: size, lineHeight: 1.6, fontWeight: weight, color });
const LABEL = 'var(--color-label-normal)';
const MUTED = 'var(--color-label-alternative)';
const list: CSSProperties = { listStyle: 'none', margin: 0, padding: 0 };
const link = (l: FooterTemplateLink, size = 14): CSSProperties => ({
  ...text(size, l.strong ? LABEL : MUTED, l.strong ? 700 : 400),
  textDecoration: 'none',
});

function Links({ links, size }: { links: FooterTemplateLink[]; size?: number }) {
  return (
    <Inline as="ul" gap="sm" style={list}>
      {links.map((l, i) => (
        <li key={i}>
          <a href={l.href} style={link(l, size)}>{l.label}</a>
        </li>
      ))}
    </Inline>
  );
}

function Info({ items }: { items: ReactNode[] }) {
  return (
    <Inline gap="xs" style={text(12, MUTED)}>
      {items.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
          {i > 0 && <span aria-hidden style={{ width: 1, height: 10, background: 'var(--color-line-neutral)' }} />}
          {item}
        </span>
      ))}
    </Inline>
  );
}

const Brand = ({ brand }: { brand: ReactNode }) =>
  typeof brand === 'string' ? <p style={text(16, LABEL, 700)}>{brand}</p> : <>{brand}</>;

export function FooterTemplate({ brand, description, groups, links, info, copyright }: FooterTemplateProps) {
  const hasGroups = !!groups?.length;
  return (
    <footer style={{ borderTop: '1px solid var(--color-line-neutral)', paddingBlock: hasGroups ? 'var(--spacing-3xl)' : 'var(--spacing-xl)' }}>
      <Container size="lg">
        {hasGroups ? (
          <Stack gap="xl">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xl)' }}>
              {(brand || description) && (
                <Stack gap="2xs" style={{ flex: '1 1 240px' }}>
                  {brand && <Brand brand={brand} />}
                  {description && <p style={text(14, MUTED)}>{description}</p>}
                </Stack>
              )}
              <nav aria-label="바닥 메뉴" style={{ flex: '2 1 420px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'var(--spacing-xl)' }}>
                {groups!.map((g, i) => (
                  <Stack key={i} gap="sm">
                    <p style={text(14, LABEL, 700)}>{g.title}</p>
                    <Stack as="ul" gap="xs" style={list}>
                      {g.links.map((l, j) => (
                        <li key={j}>
                          <a href={l.href} style={link(l)}>{l.label}</a>
                        </li>
                      ))}
                    </Stack>
                  </Stack>
                ))}
              </nav>
            </div>
            {(info?.length || copyright || links?.length) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--spacing-sm)', paddingTop: 'var(--spacing-lg)', borderTop: '1px solid var(--color-line-neutral)' }}>
                <Stack gap="2xs">
                  {info?.length ? <Info items={info} /> : null}
                  {copyright && <p style={text(12, MUTED)}>{copyright}</p>}
                </Stack>
                {links?.length ? <Links links={links} size={12} /> : null}
              </div>
            )}
          </Stack>
        ) : (
          <Stack gap="md">
            {brand && <Brand brand={brand} />}
            {links?.length ? <Links links={links} /> : null}
            {(info?.length || copyright) && (
              <Stack gap="2xs">
                {info?.length ? <Info items={info} /> : null}
                {copyright && <p style={text(12, MUTED)}>{copyright}</p>}
              </Stack>
            )}
          </Stack>
        )}
      </Container>
    </footer>
  );
}
