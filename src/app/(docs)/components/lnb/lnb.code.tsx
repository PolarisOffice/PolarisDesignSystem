import { AppShell, CalendarIcon, Container, DownloadIcon, FilterIcon, Gnb, IconButton, Lnb, PageHeader, SearchIcon, UserIcon } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { FitDemo } from '@/components/docs/FitDemo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { DemoBrand } from '../gnb/gnb.code';

/** 예시 메뉴 — 묶음 두 개 · 항목 여섯 개(화면 틀 2 의 기준) */
export const DEMO_SECTIONS = [
  { label: '신청', items: [{ label: '휴가 신청', icon: <CalendarIcon /> }, { label: '장비 대여', icon: <DownloadIcon />, active: true }, { label: '출장 신청', icon: <FilterIcon /> }] },
  { label: '관리', items: [{ label: '결재함', icon: <FilterIcon /> }, { label: '사용자', icon: <UserIcon /> }, { label: '설정', icon: <SearchIcon /> }] },
];

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'side-menu',
    title: '화면 틀 2 · 왼쪽 메뉴형',
    desc: '메뉴가 6개 이상이거나 묶음이 있으면 Lnb 에 두고, Gnb 에는 items 를 주지 않아요. 960 이하에서는 GNB 햄버거가 LNB 서랍을 열어요.',
    previewName: 'Lnb',
    code: `import { AppShell, Container, Gnb, Lnb, PageHeader } from '${PDS_PACKAGE}';

<AppShell
  gnb={<Gnb brand={<AppBrand />} actions={<MyActions />} />}
  lnb={
    <Lnb
      variant="icon"
      sections={[
        { label: '신청', items: [
          { label: '휴가 신청', icon: <CalendarIcon />, href: '/leave' },
          { label: '장비 대여', icon: <DownloadIcon />, href: '/rental', active: true },
        ] },
        { label: '관리', items: [
          { label: '사용자', icon: <UserIcon />, href: '/users' },
        ] },
      ]}
    />
  }
>
  <Container size="sm">
    <PageHeader title="장비 대여" />
  </Container>
</AppShell>`,
    preview: (
      <DemoRow>
        <FitDemo width={1064} style={{ height: 420, overflow: 'hidden', outline: '1px dashed var(--color-line-normal)' }}>
          <AppShell
            style={{ minHeight: 420 }}
            gnb={<Gnb sticky={false} brand={<DemoBrand />} actions={<IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />} />}
            lnb={<Lnb variant="icon" sections={DEMO_SECTIONS} />}
          >
            <Container size="sm" style={{ paddingBlock: 48 }}>
              <PageHeader title="장비 대여" description="필요한 장비와 기간을 알려 주세요." />
            </Container>
          </AppShell>
        </FitDemo>
      </DemoRow>
    ),
  },
  {
    id: 'rail',
    title: '접는 레일',
    desc: 'variant="icon" 에 collapsed 를 주면 아이콘만 남는 64 레일이 돼요. onCollapsedChange 를 함께 주면 맨 아래에 접기 · 펼치기 버튼이 생겨요.',
    previewName: 'Lnb',
    code: `import { Lnb } from '${PDS_PACKAGE}';

const [collapsed, setCollapsed] = useState(true);

<Lnb variant="icon" sections={sections} collapsed={collapsed} onCollapsedChange={setCollapsed} />`,
    preview: (
      <DemoRow>
        <div style={{ height: 420, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' }}>
          <Lnb variant="icon" collapsed sections={DEMO_SECTIONS} />
        </div>
      </DemoRow>
    ),
  },
];

export default function LnbCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
