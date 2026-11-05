import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import ListRowDesign, { ListRowSpecification } from './list-row.design';
import ListRowCode from './list-row.code';

const meta = pageMeta('/components/list-row')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Contents → List Row) */
export default function ListRowPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>목록·설정 화면의 한 줄이에요. 행마다 높이와 여백이 같아져 목록이 반듯해 보여요.</PageLead>
      <DocTabs
        design={<ListRowDesign />}
        code={
          <>
            <ListRowCode />
            <ListRowSpecification />
          </>
        }
        codeBadge={isComponentLive('list-row') ? undefined : '준비 중'}
      />
    </>
  );
}
