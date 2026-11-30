import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import IconButtonDesign, { IconButtonSpecification } from './icon-button.design';
import IconButtonCode from './icon-button.code';

const meta = pageMeta('/components/icon-button')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 원본: Figma `Action → IconButton`(4527:8230). 2.0.0 에 컴포넌트가 생겼고 페이지는 2.1.0 에 더했다 */
export default function IconButtonPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>레이블 없이 아이콘만 있는 버튼이에요. 자주 쓰는 도구를 좁은 자리에 둘 때 써요.</PageLead>
      <DocTabs
        design={<IconButtonDesign />}
        code={
          <>
            <IconButtonCode />
            <IconButtonSpecification />
          </>
        }
        codeBadge={isComponentLive('icon-button') ? undefined : '준비 중'}
      />
    </>
  );
}
