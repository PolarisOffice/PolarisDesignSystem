import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import FileUploadDesign, { FileUploadSpecification } from './file-upload.design';
import FileUploadCode from './file-upload.code';

const meta = pageMeta('/components/file-upload')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-12 신설 (피그마 Action → File Upload) */
export default function FileUploadPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>파일을 골라 올리는 칸이에요. 누르거나 끌어다 놓아 고르고, 고른 파일은 아래 목록에서 확인하고 뺄 수 있어요.</PageLead>
      <DocTabs
        design={<FileUploadDesign />}
        code={
          <>
            <FileUploadCode />
            <FileUploadSpecification />
          </>
        }
        codeBadge={isComponentLive('file-upload') ? undefined : '준비 중'}
      />
    </>
  );
}
