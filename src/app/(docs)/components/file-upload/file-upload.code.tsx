import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { FileUploadDemo, FileUploadFormDemo, FileUploadSizeDemo } from './file-upload.demo';

const STATE = `const [files, setFiles] = useState<FileUploadItem[]>([]);

// 고른 파일 → 목록에 넣고 올리기 시작. 걸러진 파일도 이유와 함께 남긴다
const onSelect = (accepted: File[], rejected: FileUploadRejection[]) => {
  setFiles((xs) => [
    ...xs,
    ...accepted.map((f) => ({ id: crypto.randomUUID(), name: f.name, size: f.size, status: 'uploading' as const, progress: 0 })),
    ...rejected.map((r) => ({
      id: crypto.randomUUID(),
      name: r.file.name,
      status: 'error' as const,
      error: r.reason === 'size' ? '30MB를 넘어 올리지 못했어요.' : 'PDF나 이미지만 올릴 수 있어요.',
    })),
  ]);
  // 올리면서 progress 를 갱신하고, 끝나면 status: 'done'
};
const onRemove = (id: string) => setFiles((xs) => xs.filter((x) => x.id !== id));`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'dropzone',
    title: 'Dropzone',
    desc: '파일을 올리는 게 그 화면의 주된 일일 때 써요. 영역 전체를 누르거나 끌어다 놓아요. 형식 · 크기 안내는 description 으로 줘요.',
    previewName: 'FileUpload',
    code: `import { FileUpload, type FileUploadItem, type FileUploadRejection } from '${PDS_PACKAGE}';

${STATE}

<FileUpload
  variant="dropzone"
  accept=".pdf,image/*"
  multiple
  maxSize={30 * 1024 * 1024}
  description="30MB 이하 PDF · 이미지, 여러 개 가능"
  files={files}
  onSelect={onSelect}
  onRemove={onRemove}
/>`,
    preview: (
      <DemoRow>
        <FileUploadDemo variant="dropzone" />
      </DemoRow>
    ),
  },
  {
    id: 'field',
    title: 'Field',
    desc: '폼 안의 한 항목일 때 써요. 높이는 같은 size 의 다른 입력칸과 같아요(기본 40). 칸에는 고른 개수(파일 1개)가, 이름은 아래 목록에 보여요.',
    previewName: 'FileUpload',
    code: `import { FileUpload } from '${PDS_PACKAGE}';

<FileUpload accept=".pdf,image/*" multiple maxSize={30 * 1024 * 1024} files={files} onSelect={onSelect} onRemove={onRemove} />`,
    preview: (
      <DemoRow>
        <FileUploadDemo withFiles />
      </DemoRow>
    ),
  },
  {
    id: 'size',
    title: 'Size',
    desc: '입력칸형은 lg 48 · md 40 · sm 32 세 크기예요. 같은 줄의 InputField · Select 와 같은 size 를 줘요. 주지 않으면 md, 767px 이하에서는 lg 예요.',
    previewName: 'FileUpload',
    code: `import { FileUpload, InputField } from '${PDS_PACKAGE}';

<InputField size="sm" placeholder="금액" />
<FileUpload size="sm" accept=".pdf,image/*" files={files} onSelect={onSelect} onRemove={onRemove} />`,
    preview: (
      <DemoRow>
        <FileUploadSizeDemo />
      </DemoRow>
    ),
  },
  {
    id: 'form-field',
    title: 'FormField 안에서',
    desc: '폼에서는 FormField 로 감싸요. 제목 · 형식 안내 · 오류 문구는 FormField 가 맡아요.',
    previewName: 'FileUpload',
    code: `import { FileUpload, FormField } from '${PDS_PACKAGE}';

<FormField label="첨부" helper="PDF · 이미지 30MB까지">
  <FileUpload accept=".pdf,image/*" multiple maxSize={30 * 1024 * 1024} files={files} onSelect={onSelect} onRemove={onRemove} />
</FormField>`,
    preview: (
      <DemoRow>
        <FileUploadFormDemo />
      </DemoRow>
    ),
  },
];

export default function FileUploadCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
