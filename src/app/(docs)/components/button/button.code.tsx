import { Button, DownloadIcon } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { BUTTON_GHOST_VARIANTS, BUTTON_SIZES, BUTTON_SOLID_VARIANTS } from './button.data';

/**
 * Button — Code 탭.
 *
 * 코드 문자열은 `button.data.ts` 에서 **파생**한다. Design 탭의 스펙 표와 같은 배열을 읽으므로
 * variant 를 하나 추가하면 양쪽이 함께 따라온다 — 손으로 두 벌 관리하는 문제가 안 생긴다.
 *
 * 패키지 배포 후 할 일: 각 spec 에 `preview:` 한 줄씩 추가. 같은 배열을 돌면 된다. 예)
 *   preview: <DemoRow>{BUTTON_SOLID_VARIANTS.map(v => <Button key={v.name} variant={v.name}>{v.label}</Button>)}</DemoRow>
 *
 * 예제 제목의 앵커는 CodeExample 이 spec 의 `id` 에서 `code-{id}` 로 만든다 — 여기서 손으로
 * 헤딩을 쓸 일이 없다. 목차가 활성 탭만 싣는 것은 DocTabs 가 보장한다.
 */

const IMPORT = `import { Button } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'solid',
    title: 'Solid',
    desc: '배경이 채워진 기본 형태예요. 화면 내 가장 중요한 단일 액션에만 Primary 를 써요.',
    previewName: 'Button',
    code: `${IMPORT}

${BUTTON_SOLID_VARIANTS.map((v) => `<Button variant="${v.name}">${v.label}</Button>`).join('\n')}`,
    preview: (
      <DemoRow>
        {BUTTON_SOLID_VARIANTS.map((v) => (
          <Button key={v.name} variant={v.name}>
            {v.label}
          </Button>
        ))}
      </DemoRow>
    ),
  },
  {
    id: 'ghost',
    title: 'Ghost',
    desc: '배경 없는 형태예요. Ghost 3종은 테두리만 있고, Text 는 테두리도 없어 더 보기 · 초기화 같은 작은 보조 동작에 써요.',
    previewName: 'Button',
    code: `${IMPORT}

${BUTTON_GHOST_VARIANTS.map((v) => `<Button variant="${v.name}">${v.label}</Button>`).join('\n')}`,
    preview: (
      <DemoRow>
        {BUTTON_GHOST_VARIANTS.map((v) => (
          <Button key={v.name} variant={v.name}>
            {v.label}
          </Button>
        ))}
      </DemoRow>
    ),
  },
  {
    id: 'default',
    title: 'Default',
    desc: '흰 배경에 테두리가 있는 기본 버튼이에요. Ghost 와 달리 배경을 칠하고 hover 색이 있어요.',
    previewName: 'Button',
    code: `${IMPORT}

<Button variant="default">버튼</Button>`,
    preview: (
      <DemoRow>
        <Button variant="default">버튼</Button>
      </DemoRow>
    ),
  },
  {
    id: 'size',
    title: 'Size',
    desc: '64 · 54 · 48 · 40 · 32 · 24 여섯 단계. 기본은 40, 767 이하는 48 이에요(2.0, 1.x 는 어디서나 48). 큰 폼은 48, 표 툴바 · 설정 행은 32.',
    previewName: 'Button',
    code: `${IMPORT}

${BUTTON_SIZES.map((b) => `<Button size={${b.size}}>버튼 레이블</Button>`).join('\n')}`,
    preview: (
      <DemoRow>
        {BUTTON_SIZES.map((b) => (
          <Button key={b.size} size={b.size}>
            버튼 레이블
          </Button>
        ))}
      </DemoRow>
    ),
  },
  {
    id: 'icon',
    title: 'Icon',
    desc: '아이콘은 좌우 어느 쪽에도 놓을 수 있어요. 시각적 균형에 따라 좌우 여백을 조정해요.',
    previewName: 'Button',
    code: `${IMPORT}
// 해당 아이콘은 임시 아이콘이라 교체해서 써야 해요.
import { DownloadIcon } from '${PDS_PACKAGE}';

<Button variant="primary" rightIcon={<DownloadIcon />}>버튼</Button>
<Button variant="primary" leftIcon={<DownloadIcon />}>버튼</Button>`,
    preview: (
      <DemoRow>
        <Button variant="primary" rightIcon={<DownloadIcon />}>
          버튼
        </Button>
        <Button variant="primary" leftIcon={<DownloadIcon />}>
          버튼
        </Button>
      </DemoRow>
    ),
  },
  {
    id: 'disabled',
    title: 'Disabled',
    desc: 'Disabled 는 투명도가 아니라 색을 바꿔요.',
    previewName: 'Button',
    code: `${IMPORT}

<Button variant="primary" disabled>버튼</Button>`,
    preview: (
      <DemoRow>
        <Button variant="primary" disabled>
          버튼
        </Button>
      </DemoRow>
    ),
  },
];

export default function ButtonCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
