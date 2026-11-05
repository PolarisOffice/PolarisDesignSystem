import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import TextareaDesign, { TextareaSpecification } from './textarea.design';
import TextareaCode from './textarea.code';

const meta = pageMeta('/components/textarea')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-10-26 신설 (피그마 Action → Textarea) */
export default function TextareaPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>여러 줄 글을 받는 입력칸이에요. 폼에서는 FormField 안에 넣어 제목·도움말과 함께 써요.</PageLead>
      <DocTabs
        design={<TextareaDesign />}
        code={
          <>
            <TextareaCode />
            <TextareaSpecification />
          </>
        }
        codeBadge={isComponentLive('textarea') ? undefined : '준비 중'}
      />
    </>
  );
}
