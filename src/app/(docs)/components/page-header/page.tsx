import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import PageHeaderDesign, { PageHeaderSpecification } from './page-header.design';
import PageHeaderCode from './page-header.code';

const meta = pageMeta('/components/page-header')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-10-26 신설 (피그마 Contents → Page Header) */
export default function PageHeaderPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>화면 맨 위 제목 영역이에요. 제목·설명·버튼 자리가 화면마다 같아지게 해요.</PageLead>
      <DocTabs
        design={<PageHeaderDesign />}
        code={
          <>
            <PageHeaderCode />
            <PageHeaderSpecification />
          </>
        }
        codeBadge={isComponentLive('page-header') ? undefined : '준비 중'}
      />
    </>
  );
}
