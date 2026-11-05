import { Card } from '../components/card/index.js';
import { ListRow } from '../components/list-row/index.js';
import { PageHeader } from '../components/page-header/index.js';
import { Container, Stack } from '../components/stack/index.js';

import type { CSSProperties, ReactNode } from 'react';
import type { ContainerSize } from '../components/stack/types.js';
import type { SpacingToken } from '../tokens.js';
import type { TemplateRow, TemplateSideCard } from './types.js';

/**
 * 템플릿 공통 바탕 — 화면 폭(Container) + 위아래 여백(GNB 아래 32 · 맨 아래 64) + 큰 덩어리 사이 간격.
 *
 * 템플릿은 **화면 틀(GNB · LNB)을 갖지 않는다**(2026-11-02 원칙). 틀은 앱이 AppShell 로 한 번 만들고,
 * 템플릿은 그 안 본문만 그린다 — 화면마다 메뉴가 따로 생기지 않게.
 */
export function TemplatePage({
  size = 'lg',
  gap = 'lg',
  aside,
  children,
}: {
  size?: ContainerSize;
  gap?: SpacingToken;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Container size={size} aside={aside} style={{ paddingBlock: 'var(--spacing-xl) var(--spacing-4xl)' }}>
      <Stack gap={gap}>{children}</Stack>
    </Container>
  );
}

/** 테두리 상자 — 정보 줄 · 설정 줄 묶음 */
export const BOX: CSSProperties = { border: '1px solid var(--color-line-neutral)', borderRadius: 'var(--radius-md)', overflow: 'hidden' };

export function Rows({ rows, padded }: { rows: TemplateRow[]; padded?: boolean }) {
  return (
    <>
      {rows.map((r, i) => (
        <ListRow
          key={i}
          leading={r.leading}
          title={r.title}
          description={r.description}
          trailing={r.trailing}
          chevron={r.chevron}
          href={r.href}
          onClick={r.onClick}
          style={padded ? { paddingInline: 20 } : undefined}
        />
      ))}
    </>
  );
}

/** 구역 하나 — 구역 제목(Section 20) + 12 + 내용 */
export function TemplateSection({ title, children, gap = 'xs' }: { title: ReactNode; children: ReactNode; gap?: SpacingToken }) {
  return (
    <Stack gap={gap}>
      <PageHeader level="section" as="h2" title={title} />
      {children}
    </Stack>
  );
}

/** 옆 칸 — 본문보다 한 단 낮게: 구역 제목(20) 대신 Card 제목(14), 카드 사이 24 */
export function SideCards({ cards }: { cards: TemplateSideCard[] }) {
  return (
    <Stack gap="lg">
      {cards.map((c, i) => (
        <Card key={i} title={c.title} flush>
          {c.rows ? <Rows rows={c.rows} padded /> : c.children}
        </Card>
      ))}
    </Stack>
  );
}
