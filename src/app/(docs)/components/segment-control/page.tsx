import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import SegmentControlDesign, { SegmentControlSpecification } from './segment-control.design';
import SegmentControlCode from './segment-control.code';

const meta = pageMeta('/components/segment-control')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 원본: PDS `docs/components/segment-control.md` */
export default function SegmentControlPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>
        몇 개 중 하나를 골라 같은 화면에서 바로 바꿔요. 보기 방식 전환 · 설정 값 · 카테고리 고르기에 써요.
      </PageLead>
      <DocTabs
        design={<SegmentControlDesign />}
        code={
          <>
            <SegmentControlCode />
            <SegmentControlSpecification />
          </>
        }
        codeBadge={isComponentLive('segment-control') ? undefined : '준비 중'}
      />
    </>
  );
}
