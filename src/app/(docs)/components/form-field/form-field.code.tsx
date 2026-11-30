import { DatePicker, FormField, InputField, RadioGroup, Radio, SegmentControl, Select, Stack, Textarea } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { FormField, InputField } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'form-field',
    title: 'Form Field',
    desc: '입력칸 하나를 감싸 제목·필수 표시·도움말을 붙여요. id 와 aria 연결은 FormField 가 넣어 줘요.',
    previewName: 'FormField',
    code: `${IMPORT}

<FormField label="이름" required helper="실명으로 적어 주세요.">
  <InputField size="md" placeholder="홍길동" />
</FormField>`,
    preview: (
      <DemoRow>
        <FormField label="이름" required helper="실명으로 적어 주세요." style={{ width: 320 }}>
          <InputField size="md" placeholder="홍길동" />
        </FormField>
      </DemoRow>
    ),
  },
  {
    id: 'error',
    title: 'Error',
    desc: 'error 를 주면 입력칸 테두리가 오류색이 되고 도움말 자리에 문구가 떠요. 입력칸에는 error 를 따로 주지 않아요.',
    previewName: 'FormField',
    code: `${IMPORT}

<FormField label="이메일" required error="이메일 형식이 아니에요.">
  <InputField size="md" defaultValue="name@" />
</FormField>`,
    preview: (
      <DemoRow>
        <FormField label="이메일" required error="이메일 형식이 아니에요." style={{ width: 320 }}>
          <InputField size="md" defaultValue="name@" />
        </FormField>
      </DemoRow>
    ),
  },
  {
    id: 'form',
    title: '폼 한 벌',
    desc: '항목은 Stack gap="sm"(16) 으로 쌓아요. 입력칸 종류가 달라도 제목·문구 자리가 같아요.',
    previewName: 'FormField',
    code: `import { FormField, InputField, Select, Stack, Textarea } from '${PDS_PACKAGE}';

<Stack gap="sm">
  <FormField label="이름" required>
    <InputField size="md" placeholder="홍길동" />
  </FormField>
  <FormField label="부서">
    <Select size="md" placeholder="선택" options={[{ value: 'design', label: '디자인팀' }]} />
  </FormField>
  <FormField label="요청 내용" helper="어디에 쓰려는지 함께 알려 주세요.">
    <Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount />
  </FormField>
</Stack>`,
    preview: (
      <DemoRow>
        <Stack gap="sm" style={{ width: 360 }}>
          <FormField label="이름" required>
            <InputField size="md" placeholder="홍길동" />
          </FormField>
          <FormField label="부서">
            <Select size="md" placeholder="선택" options={[{ value: 'design', label: '디자인팀' }]} />
          </FormField>
          <FormField label="요청 내용" helper="어디에 쓰려는지 함께 알려 주세요.">
            <Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount />
          </FormField>
        </Stack>
      </DemoRow>
    ),
  },
  {
    id: 'choice-date',
    title: '고르기 · 날짜',
    desc: 'SegmentControl · RadioGroup · DatePicker 도 FormField 로 감싸요. 제목이 이름이 되고 helper · required 가 연결돼요. 기간은 DatePicker mode="range" 하나로, 폭은 두 칸 그리드의 한 칸으로 정해요.',
    previewName: 'FormField',
    code: `import { DatePicker, FormField, Radio, RadioGroup, SegmentControl, Stack } from '${PDS_PACKAGE}';

<Stack gap="sm">
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
    <FormField label="기간" required helper="일정을 잡을 날짜 범위예요">
      <DatePicker mode="range" />
    </FormField>
    <FormField label="조율 단위">
      <SegmentControl
        items={[{ value: 'day', label: '날짜' }, { value: 'time', label: '시간' }]}
        defaultValue="day"
      />
    </FormField>
  </div>
  <FormField label="참석 여부" required>
    <RadioGroup name="attend" inline>
      <Radio value="yes" label="참석" />
      <Radio value="no" label="불참" />
    </RadioGroup>
  </FormField>
</Stack>`,
    preview: (
      <DemoRow>
        <Stack gap="sm" style={{ width: '100%', maxWidth: 640 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            <FormField label="기간" required helper="일정을 잡을 날짜 범위예요">
              <DatePicker mode="range" />
            </FormField>
            <FormField label="조율 단위">
              <SegmentControl items={[{ value: 'day', label: '날짜' }, { value: 'time', label: '시간' }]} defaultValue="day" />
            </FormField>
          </div>
          <FormField label="참석 여부" required>
            <RadioGroup name="attend" inline>
              <Radio value="yes" label="참석" />
              <Radio value="no" label="불참" />
            </RadioGroup>
          </FormField>
        </Stack>
      </DemoRow>
    ),
  },
];

export default function FormFieldCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
