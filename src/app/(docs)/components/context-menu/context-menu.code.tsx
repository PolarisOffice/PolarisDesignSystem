import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

import {
  BaseDemo,
  Case1Demo,
  Case2Demo,
  DividerDemo,
  RichDemo,
  ScrollDemo,
  SelectedColorDemo,
} from './context-menu.demo';

const IMPORT = `import { Menu, MenuItem, MenuDivider } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'base',
    title: 'Base · Single List',
    desc: '너비는 부모 기준 fill 로 채워요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <BaseDemo />
      </DemoRow>
    ),
    code: `${IMPORT}

<Menu>
  <MenuItem>Text</MenuItem>
  <MenuItem selected>Text</MenuItem>
  <MenuItem>Text</MenuItem>
</Menu>`,
  },
  {
    id: 'plain',
    title: 'Text Only',
    desc: '고르는 목록이 아니라 실행 메뉴일 때. 체크 슬롯을 빼면 레이블만 남아요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <Case1Demo />
      </DemoRow>
    ),
    code: `${IMPORT}

<Menu>
  <MenuItem hideCheck>Text</MenuItem>
  <MenuItem hideCheck>Text</MenuItem>
  <MenuItem hideCheck>Text</MenuItem>
</Menu>`,
  },
  {
    id: 'submenu',
    title: 'Submenu',
    desc: '하위 메뉴가 있는 항목에 화살표를 붙여요. 실제로 더 들어갈 때만 써요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <Case2Demo />
      </DemoRow>
    ),
    code: `${IMPORT}

<Menu>
  <MenuItem hideCheck hasSubmenu>Text</MenuItem>
  <MenuItem hideCheck hasSubmenu>Text</MenuItem>
</Menu>`,
  },
  {
    id: 'description',
    title: 'Icon + Description',
    desc: '기능을 고르는 메뉴. icon 은 16 크기, description 은 한 줄로 써요. 두 줄 항목이라 한 줄 항목과 섞지 않아요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <RichDemo />
      </DemoRow>
    ),
    code: `import { Menu, MenuItem, SearchIcon, DownloadIcon } from '${PDS_PACKAGE}';

<Menu>
  <MenuItem icon={<SearchIcon size={16} />} description="제목과 내용으로 찾아요." selected>
    문서 찾기
  </MenuItem>
  <MenuItem icon={<DownloadIcon size={16} />} description="지금 문서를 PDF로 저장해요.">
    PDF로 내려받기
  </MenuItem>
</Menu>`,
  },
  {
    id: 'selected-color',
    title: 'Selected Color',
    desc: '선택 바탕은 회색이 기본이에요. 제품에 맞춰 바꿀 때는 바깥 요소(또는 앱 전역)에 CSS 변수 두 개를 걸어요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <SelectedColorDemo />
      </DemoRow>
    ),
    code: `/* 앱 CSS */
.brand-menu {
  --pds-menu-selected-bg: color-mix(in srgb, var(--color-accent-normal) 8%, transparent);
  --pds-menu-selected-color: var(--color-accent-normal);
}

<Menu className="brand-menu">
  <MenuItem icon={<SearchIcon size={16} />} description="제목과 내용으로 찾아요." selected>
    문서 찾기
  </MenuItem>
</Menu>`,
  },
  {
    id: 'divider',
    title: 'Divider',
    desc: '항목 그룹 구분이 필요할 때만 넣어요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <DividerDemo />
      </DemoRow>
    ),
    code: `${IMPORT}

<Menu>
  <MenuItem>Text</MenuItem>
  <MenuDivider />
  <MenuItem>Text</MenuItem>
</Menu>`,
  },
  {
    id: 'scroll',
    title: 'Scroll',
    desc: '항목이 많으면 7개까지 보이고 나머지는 스크롤해요(한 줄 항목 228px · 설명 항목 445px). 10개를 넘으면 그룹 분리를 먼저 검토해요.',
    previewName: 'Menu',
    preview: (
      <DemoRow>
        <ScrollDemo />
      </DemoRow>
    ),
    code: `${IMPORT}

<Menu maxHeight={220}>
  {items.map((item) => (
    <MenuItem key={item.id}>{item.label}</MenuItem>
  ))}
</Menu>`,
  },
];

export default function ContextMenuCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
