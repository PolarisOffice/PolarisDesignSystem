import { FormField, Textarea } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { TextareaControlledDemo } from './textarea.demo';

const IMPORT = `import { Textarea } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'textarea',
    title: 'Textarea',
    desc: '여러 줄 입력칸이에요. 최소 높이 128 이고 내용이 길면 늘어나요. maxLength 와 showCount 를 함께 주면 글자 수가 보여요.',
    previewName: 'Textarea',
    code: `${IMPORT}

<Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount />`,
    preview: (
      <DemoRow>
        <div style={{ width: 360 }}>
          <Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount />
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'form-field',
    title: 'FormField 안에서',
    desc: '폼에서는 FormField 로 감싸요. 제목·도움말·오류 문구는 FormField 가 맡고, 오류면 Textarea 테두리가 저절로 바뀌어요.',
    previewName: 'Textarea',
    code: `import { FormField, Textarea } from '${PDS_PACKAGE}';

<FormField label="요청 내용" required error="내용을 적어 주세요.">
  <Textarea placeholder="내용을 입력하세요" />
</FormField>`,
    preview: (
      <DemoRow>
        <FormField label="요청 내용" required error="내용을 적어 주세요." style={{ width: 360 }}>
          <Textarea placeholder="내용을 입력하세요" />
        </FormField>
      </DemoRow>
    ),
  },
  {
    id: 'controlled',
    title: 'Controlled',
    desc: '바깥 상태와 묶을 때는 value 와 onChange 를 함께 줘요.',
    previewName: 'Textarea',
    code: `${IMPORT}

const [value, setValue] = useState('');

<Textarea value={value} onChange={(e) => setValue(e.target.value)} maxLength={500} showCount />`,
    preview: (
      <DemoRow>
        <TextareaControlledDemo />
      </DemoRow>
    ),
  },
];

export default function TextareaCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
