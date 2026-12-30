'use client';

import { useEffect, useState } from 'react';
import { FileUpload, FormField, InputField } from '@polarisoffice/pds-react';
import type { FileUploadItem, FileUploadProps, FileUploadRejection, FileUploadVariant } from '@polarisoffice/pds-react';
import { SAMPLE_FILES } from './file-upload.data';

const MB = 1024 * 1024;

let seq = 0;
const REASON = { type: 'PDF나 이미지만 올릴 수 있어요.', size: '30MB를 넘어 올리지 못했어요.' };

/** 고른 파일 목록 + 올리기 흉내(진행률이 0.6초마다 오른다). 가이드 견본용 */
export function useDemoFiles(initial: FileUploadItem[] = []) {
  const [files, setFiles] = useState<FileUploadItem[]>(initial);
  useEffect(() => {
    const t = setInterval(
      () => setFiles((xs) => xs.map((x) => (x.status === 'uploading' ? { ...x, progress: Math.min(100, (x.progress ?? 0) + 20), status: (x.progress ?? 0) + 20 >= 100 ? 'done' : 'uploading', size: x.size ?? 2.4 * MB } : x))),
      600,
    );
    return () => clearInterval(t);
  }, []);
  const onSelect = (accepted: File[], rejected: FileUploadRejection[]) =>
    setFiles((xs) => [
      ...xs,
      ...accepted.map<FileUploadItem>((f) => ({ id: `f${++seq}`, name: f.name, size: f.size, status: 'uploading', progress: 0 })),
      ...rejected.map<FileUploadItem>((r) => ({ id: `f${++seq}`, name: r.file.name, status: 'error', error: REASON[r.reason] })),
    ]);
  const onRemove = (id: string) => setFiles((xs) => xs.filter((x) => x.id !== id));
  return { files, onSelect, onRemove };
}

/** 살아 있는 견본 — 실제로 파일을 골라 볼 수 있다(올리기는 흉내) */
export function FileUploadDemo({ variant = 'field', withFiles = false }: { variant?: FileUploadVariant; withFiles?: boolean }) {
  const f = useDemoFiles(withFiles ? SAMPLE_FILES : []);
  return (
    <div style={{ width: variant === 'dropzone' ? 480 : 400, maxWidth: '100%' }}>
      <FileUpload
        variant={variant}
        accept=".pdf,image/*"
        multiple
        maxSize={30 * MB}
        description={variant === 'dropzone' ? '30MB 이하 PDF · 이미지, 여러 개 가능' : undefined}
        {...f}
      />
    </div>
  );
}

export function FileUploadFormDemo() {
  const f = useDemoFiles(SAMPLE_FILES.slice(0, 1));
  return (
    <FormField label="첨부" helper="PDF · 이미지 30MB까지" style={{ width: 400, maxWidth: '100%' }}>
      <FileUpload accept=".pdf,image/*" multiple maxSize={30 * MB} {...f} />
    </FormField>
  );
}

/** Design 탭 그림 — 서버 컴포넌트는 함수를 넘길 수 없어 X(빼기)가 보이도록 여기서 빈 onRemove 를 붙인다 */
export function FileUploadFigure(props: Omit<FileUploadProps, 'onRemove'>) {
  return <FileUpload {...props} onRemove={() => {}} />;
}

/** 크기 견본 — 같은 크기의 InputField 와 한 줄에 */
export function FileUploadSizeDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 440, maxWidth: '100%' }}>
      {(['lg', 'md', 'sm'] as const).map((s) => (
        <div key={s} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 140 }}>
            <InputField size={s} placeholder={`금액 (${s})`} fullWidth />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <FileUpload size={s} />
          </div>
        </div>
      ))}
    </div>
  );
}
