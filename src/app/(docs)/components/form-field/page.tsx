import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import FormFieldDesign, { FormFieldSpecification } from './form-field.design';
import FormFieldCode from './form-field.code';

const meta = pageMeta('/components/form-field')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-10-26 신설 (피그마 Action → Form Field) */
export default function FormFieldPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>폼 항목 한 줄을 만드는 틀이에요. 제목·필수 표시·입력칸·도움말을 한 묶음으로 놓아요.</PageLead>
      <DocTabs
        design={<FormFieldDesign />}
        code={
          <>
            <FormFieldCode />
            <FormFieldSpecification />
          </>
        }
        codeBadge={isComponentLive('form-field') ? undefined : '준비 중'}
      />
    </>
  );
}
