import { ActionBar, Button } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { ActionBar, Button } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'action-bar',
    title: 'Action Bar',
    desc: '보조 버튼을 먼저, 주 버튼 하나를 맨 끝에 둬요. 버튼에 size 를 주지 않으면 데스크톱 40, 모바일 48 로 맞춰져요.',
    previewName: 'ActionBar',
    code: `${IMPORT}

<ActionBar message="저장하지 않은 변경이 있어요">
  <Button variant="default">취소</Button>
  <Button>저장</Button>
</ActionBar>`,
    preview: (
      <DemoRow>
        <div style={{ width: '100%' }}>
          <ActionBar message="저장하지 않은 변경이 있어요">
            <Button variant="default">취소</Button>
            <Button>저장</Button>
          </ActionBar>
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'sticky',
    title: 'Sticky',
    desc: '긴 폼·설정 화면은 sticky 로 스크롤 영역 아래에 붙여요. 내용이 길어도 버튼이 늘 보여요.',
    previewName: 'ActionBar',
    code: `${IMPORT}

<form>
  {/* 긴 폼 항목들 */}
  <ActionBar sticky>
    <Button variant="default">취소</Button>
    <Button type="submit">저장</Button>
  </ActionBar>
</form>`,
  },
];

export default function ActionBarCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
