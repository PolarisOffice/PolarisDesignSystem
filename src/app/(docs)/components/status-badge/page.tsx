import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import StatusBadgeDesign, { StatusBadgeSpecification } from './status-badge.design';
import StatusBadgeCode from './status-badge.code';

const meta = pageMeta('/components/status-badge')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Contents → Status Badge) */
export default function StatusBadgePage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>완료·오류 같은 상태를 보여 주는 배지예요. 누를 수 없고, 색은 점 하나로만 보여 줘요.</PageLead>
      <DocTabs
        design={<StatusBadgeDesign />}
        code={
          <>
            <StatusBadgeCode />
            <StatusBadgeSpecification />
          </>
        }
        codeBadge={isComponentLive('status-badge') ? undefined : '준비 중'}
      />
    </>
  );
}
