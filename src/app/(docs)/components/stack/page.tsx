import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import StackDesign, { StackSpecification } from './stack.design';
import StackCode from './stack.code';

const meta = pageMeta('/components/stack')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-10-26 신설 — Stack·Inline·Container 를 한 페이지에서(패키지도 stack 폴더 하나) */
export default function StackPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>간격과 폭을 이름으로만 정하는 레이아웃 부품이에요. Stack(세로) · Inline(가로) · Container(폭).</PageLead>
      <DocTabs
        design={<StackDesign />}
        code={
          <>
            <StackCode />
            <StackSpecification />
          </>
        }
        codeBadge={isComponentLive('stack') ? undefined : '준비 중'}
      />
    </>
  );
}
