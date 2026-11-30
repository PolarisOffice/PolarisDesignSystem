import { DownloadIcon, FilterIcon, IconButton, MoreIcon, SearchIcon, Tooltip } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow, DemoCol } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { ICON_BUTTON_SIZES } from './icon-button.data';

const IMPORT = `import { IconButton, Tooltip, MoreIcon } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'base',
    title: 'Base',
    desc: '레이블이 없으니 aria-label 을 꼭 주고, 같은 문구의 Tooltip 으로 감싸요.',
    previewName: 'IconButton',
    code: `${IMPORT}

<Tooltip content="더보기">
  <IconButton size={32} icon={<MoreIcon />} aria-label="더보기" />
</Tooltip>`,
    preview: (
      <DemoRow>
        <Tooltip content="더보기">
          <IconButton size={32} icon={<MoreIcon />} aria-label="더보기" />
        </Tooltip>
      </DemoRow>
    ),
  },
  {
    id: 'variant',
    title: 'Variant',
    desc: 'ghost(기본)는 평소 면이 없고, filled 는 회색 면이 늘 있어요. 툴바처럼 버튼임을 보여야 할 때 filled 예요.',
    previewName: 'IconButton',
    code: `${IMPORT}

<IconButton variant="ghost" size={32} icon={<MoreIcon />} aria-label="더보기" />
<IconButton variant="filled" size={32} icon={<MoreIcon />} aria-label="더보기" />`,
    preview: (
      <DemoRow gap="wide">
        <DemoCol label="ghost">
          <IconButton variant="ghost" size={32} icon={<MoreIcon />} aria-label="더보기" />
        </DemoCol>
        <DemoCol label="filled">
          <IconButton variant="filled" size={32} icon={<MoreIcon />} aria-label="더보기" />
        </DemoCol>
      </DemoRow>
    ),
  },
  {
    id: 'size',
    title: 'Size',
    desc: `40 · 32 · 28 세 단계. 아이콘 크기는 버튼이 정해요 — ${ICON_BUTTON_SIZES.map((r) => `${r.size} 에 ${r.icon}`).join(' · ')}.`,
    previewName: 'IconButton',
    code: `${IMPORT}

${ICON_BUTTON_SIZES.map((r) => `<IconButton size={${r.size}} icon={<MoreIcon />} aria-label="더보기" />`).join('\n')}`,
    preview: (
      <DemoRow gap="wide">
        {ICON_BUTTON_SIZES.map((r) => (
          <DemoCol key={r.size} label={`${r.size} · 아이콘 ${r.icon}`}>
            <IconButton variant="filled" size={r.size} icon={<MoreIcon />} aria-label="더보기" />
          </DemoCol>
        ))}
      </DemoRow>
    ),
  },
  {
    id: 'toolbar',
    title: '툴바',
    desc: '여러 개를 나란히 둘 때는 같은 크기 · 같은 변형으로 맞추고 사이를 4 로 둬요.',
    previewName: 'IconButton',
    code: `import { IconButton, Tooltip, SearchIcon, DownloadIcon, FilterIcon } from '${PDS_PACKAGE}';

<div style={{ display: 'flex', gap: 4 }}>
  <Tooltip content="검색"><IconButton size={32} icon={<SearchIcon />} aria-label="검색" /></Tooltip>
  <Tooltip content="거르기"><IconButton size={32} icon={<FilterIcon />} aria-label="거르기" /></Tooltip>
  <Tooltip content="내려받기"><IconButton size={32} icon={<DownloadIcon />} aria-label="내려받기" /></Tooltip>
</div>`,
    preview: (
      <DemoRow>
        <div style={{ display: 'flex', gap: 4 }}>
          <Tooltip content="검색"><IconButton size={32} icon={<SearchIcon />} aria-label="검색" /></Tooltip>
          <Tooltip content="거르기"><IconButton size={32} icon={<FilterIcon />} aria-label="거르기" /></Tooltip>
          <Tooltip content="내려받기"><IconButton size={32} icon={<DownloadIcon />} aria-label="내려받기" /></Tooltip>
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'disabled',
    title: 'Disabled',
    desc: '지금 누를 수 없을 때. 40% 로 흐려지고 마우스를 올려도 면이 깔리지 않아요.',
    previewName: 'IconButton',
    code: `${IMPORT}

<IconButton size={32} icon={<MoreIcon />} aria-label="더보기" disabled />`,
    preview: (
      <DemoRow>
        <IconButton size={32} icon={<MoreIcon />} aria-label="더보기" disabled />
      </DemoRow>
    ),
  },
];

export default function IconButtonCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
