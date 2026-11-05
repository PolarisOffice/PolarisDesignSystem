import { Button, Container, FormField, Inline, InputField, PageHeader, Stack } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { FitDemo } from '@/components/docs/FitDemo';
import { PDS_PACKAGE } from '@/lib/docs/package';

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'stack',
    title: 'Stack · Inline',
    desc: 'Stack 은 세로, Inline 은 가로로 놓아요. 간격은 gap 에 spacing 토큰 이름으로 줘요.',
    previewName: 'Stack',
    code: `import { Button, FormField, Inline, InputField, Stack } from '${PDS_PACKAGE}';

<Stack gap="sm">
  <FormField label="이름" required>
    <InputField size="md" placeholder="홍길동" />
  </FormField>
  <FormField label="이메일">
    <InputField size="md" placeholder="name@company.com" />
  </FormField>
  <Inline gap="2xs" justify="end">
    <Button variant="default" size={40}>취소</Button>
    <Button size={40}>저장</Button>
  </Inline>
</Stack>`,
    preview: (
      <DemoRow>
        <Stack gap="sm" style={{ width: 360 }}>
          <FormField label="이름" required>
            <InputField size="md" placeholder="홍길동" />
          </FormField>
          <FormField label="이메일">
            <InputField size="md" placeholder="name@company.com" />
          </FormField>
          <Inline gap="2xs" justify="end">
            <Button variant="default" size={40}>취소</Button>
            <Button size={40}>저장</Button>
          </Inline>
        </Stack>
      </DemoRow>
    ),
  },
  {
    id: 'page',
    title: '페이지 한 벌',
    desc: 'Container 로 폭을 정하고, PageHeader 와 블록을 Stack gap="lg" 로 쌓아요. 화면을 짜는 기본 순서예요.',
    previewName: 'Container',
    code: `import { Button, Container, PageHeader, Stack } from '${PDS_PACKAGE}';

<Container size="lg">
  <Stack gap="lg">
    <PageHeader title="사용자 관리" actions={<Button size={40}>구성원 추가</Button>} />
    {/* 표·카드 같은 블록 */}
  </Stack>
</Container>`,
    preview: (
      <DemoRow>
        <Container size="lg" style={{ outline: '1px dashed var(--color-line-normal)' }}>
          <Stack gap="lg">
            <PageHeader as="h3" title="사용자 관리" actions={<Button size={40}>구성원 추가</Button>} />
            <div style={{ height: 80, borderRadius: 12, background: 'var(--color-fill-normal)' }} />
          </Stack>
        </Container>
      </DemoRow>
    ),
  },
  {
    id: 'aside',
    title: '본문 + 옆 영역',
    desc: '본문 옆에 신청 요약·결재선·도움말이 붙으면 Container 에 aside 를 줘요. 좁은 화면에서는 옆 영역이 본문 아래로 내려가요.',
    previewName: 'Container',
    code: `import { Container, PageHeader, Stack } from '${PDS_PACKAGE}';

<Container aside={<RequestSummary />}>
  <Stack gap="lg">
    <PageHeader title="장비 대여 신청" description="필요한 장비와 기간을 알려 주세요." />
    {/* 폼 카드 */}
  </Stack>
</Container>`,
    preview: (
      <DemoRow>
        {/* 문서 칸(약 710)은 2열이 서는 폭보다 좁다 — 실제 폭(1064)으로 그리고 칸에 맞춰 줄여 보여 준다 */}
        <FitDemo width={1064}>
          <Container
            aside={<div style={{ height: 160, borderRadius: 12, background: 'var(--color-fill-normal)' }} />}
            style={{ outline: '1px dashed var(--color-line-normal)' }}
          >
            <Stack gap="lg">
              <PageHeader as="h3" title="장비 대여 신청" description="필요한 장비와 기간을 알려 주세요." />
              <div style={{ height: 240, borderRadius: 12, background: 'var(--color-fill-normal)' }} />
            </Stack>
          </Container>
        </FitDemo>
      </DemoRow>
    ),
  },
];

export default function StackCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
