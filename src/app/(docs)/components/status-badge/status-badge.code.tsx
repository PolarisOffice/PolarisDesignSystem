import { StatusBadge } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { StatusBadge } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'tone',
    title: 'Tone',
    desc: '상태 다섯 가지예요. 점 색만 바뀌고, 글자는 상태색으로 칠하지 않아요.',
    previewName: 'StatusBadge',
    code: `${IMPORT}

<StatusBadge>대기</StatusBadge>
<StatusBadge tone="info">진행 중</StatusBadge>
<StatusBadge tone="success">완료</StatusBadge>
<StatusBadge tone="warning">확인 필요</StatusBadge>
<StatusBadge tone="error">오류</StatusBadge>`,
    preview: (
      <DemoRow>
        <StatusBadge>대기</StatusBadge>
        <StatusBadge tone="info">진행 중</StatusBadge>
        <StatusBadge tone="success">완료</StatusBadge>
        <StatusBadge tone="warning">확인 필요</StatusBadge>
        <StatusBadge tone="error">오류</StatusBadge>
      </DemoRow>
    ),
  },
];

export default function StatusBadgeCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
