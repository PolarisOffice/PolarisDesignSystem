import { AppShell, Container, Gnb, IconButton, PageHeader, SearchIcon, UserIcon } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { FitDemo } from '@/components/docs/FitDemo';
import { PDS_PACKAGE } from '@/lib/docs/package';

/** 예시용 앱 이름 — 로고 자리(24 · 모서리 6) + 이름. 글자 크기·굵기는 Gnb 가 Body1 16 · Bold 로 맞춘다 */
export function DemoBrand() {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span aria-hidden style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--color-accent-normal)' }} />
      업무 지원
    </span>
  );
}

const actions = (
  <>
    <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
    <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
  </>
);

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'top-menu',
    title: '화면 틀 1 · 상단 메뉴형',
    desc: '메뉴가 5개 이하면 Gnb items 로 가운데에 둬요. 화면 틀은 AppShell 이 잡아요.',
    previewName: 'Gnb',
    code: `import { AppShell, Container, Gnb, IconButton, PageHeader, SearchIcon, UserIcon } from '${PDS_PACKAGE}';

<AppShell
  gnb={
    <Gnb
      brand={<AppBrand />}
      items={[
        { label: '홈', href: '/' },
        { label: '신청', href: '/requests', active: true },
        { label: '결재', href: '/approvals' },
        { label: '관리', href: '/admin' },
      ]}
      actions={
        <>
          <IconButton size={32} aria-label="검색" icon={<SearchIcon />} />
          <IconButton size={32} aria-label="내 정보" icon={<UserIcon />} />
        </>
      }
    />
  }
>
  <Container size="sm">
    <PageHeader title="장비 대여" />
  </Container>
</AppShell>`,
    preview: (
      <DemoRow>
        {/* 문서 칸은 좁다 — 실제 폭으로 그리고 줄여 보여 준다. 높이도 잘라 보여 준다 */}
        <FitDemo width={1064} style={{ height: 300, overflow: 'hidden', outline: '1px dashed var(--color-line-normal)' }}>
          <AppShell
            style={{ minHeight: 300 }}
            gnb={<Gnb sticky={false} brand={<DemoBrand />} items={[{ label: '홈' }, { label: '신청', active: true }, { label: '결재' }, { label: '관리' }]} actions={actions} />}
          >
            <Container size="sm" style={{ paddingBlock: 48 }}>
              <PageHeader title="장비 대여" description="필요한 장비와 기간을 알려 주세요." />
            </Container>
          </AppShell>
        </FitDemo>
      </DemoRow>
    ),
  },
];

export default function GnbCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
