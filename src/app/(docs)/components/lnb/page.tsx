import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import LnbDesign, { LnbSpecification } from './lnb.design';
import LnbCode from './lnb.code';

const meta = pageMeta('/components/lnb')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Action → LNB, 2026-10-27 시안 A·B·C) */
export default function LnbPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>화면 왼쪽 세로 메뉴예요. 메뉴가 많은 앱에서 GNB 와 짝으로 써요.</PageLead>
      <DocTabs
        design={<LnbDesign />}
        code={
          <>
            <LnbCode />
            <LnbSpecification />
          </>
        }
        codeBadge={isComponentLive('lnb') ? undefined : '준비 중'}
      />
    </>
  );
}
