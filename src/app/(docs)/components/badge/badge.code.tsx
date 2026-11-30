import { Badge, PillBadge } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { Badge } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'tone',
    title: 'Tone',
    desc: '색만 정해요. 기본은 neutral(회색), 색이 있으면 같은 색 글자에 옅은 바탕이에요.',
    previewName: 'Badge',
    code: `${IMPORT}

<Badge>편집자</Badge>
<Badge tone="red">New</Badge>
<Badge tone="blue">Update</Badge>
<Badge tone="green">완료</Badge>
<Badge tone="orange">점검 중</Badge>
<Badge tone="purple">베타</Badge>`,
    preview: (
      <DemoRow>
        <Badge>편집자</Badge>
        <Badge tone="red">New</Badge>
        <Badge tone="blue">Update</Badge>
        <Badge tone="green">완료</Badge>
        <Badge tone="orange">점검 중</Badge>
        <Badge tone="purple">베타</Badge>
      </DemoRow>
    ),
  },
  {
    id: 'size',
    title: 'Size',
    desc: 'md 24(기본) · sm 20(표 셀) · xs 18(한 글자 네모)이에요. 모두 같은 옅은 색이에요.',
    previewName: 'Badge',
    code: `${IMPORT}

<Badge>편집자</Badge>
<Badge size="sm">편집자</Badge>
<Badge size="xs" tone="red">N</Badge>`,
    preview: (
      <DemoRow>
        <Badge>편집자</Badge>
        <Badge size="sm">편집자</Badge>
        <Badge size="xs" tone="red">N</Badge>
      </DemoRow>
    ),
  },
  {
    id: 'pill',
    title: 'Pill Badge',
    desc: '진하게 눈에 띄어야 하는 표시는 PillBadge 예요. 면이 tone 색(기본 red), 글자는 흰색이고 크기는 lg · md · sm · xs(동그라미)예요.',
    previewName: 'PillBadge',
    code: `import { PillBadge } from '${PDS_PACKAGE}';

<PillBadge>New</PillBadge>
<PillBadge tone="blue">Update</PillBadge>
<PillBadge tone="purple" size="sm">AI</PillBadge>
<PillBadge size="xs">3</PillBadge>`,
    preview: (
      <DemoRow>
        <PillBadge>New</PillBadge>
        <PillBadge tone="blue">Update</PillBadge>
        <PillBadge tone="purple" size="sm">AI</PillBadge>
        <PillBadge size="xs">3</PillBadge>
      </DemoRow>
    ),
  },
];

export default function BadgeCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
