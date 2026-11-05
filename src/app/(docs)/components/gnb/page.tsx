import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import GnbDesign, { GnbSpecification } from './gnb.design';
import GnbCode from './gnb.code';

const meta = pageMeta('/components/gnb')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Action → GNB, 2026-10-27 시안 A) */
export default function GnbPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>화면 맨 위 한 줄이에요. 앱 이름 · 메뉴 · 도구 자리가 화면마다 같아져요.</PageLead>
      <DocTabs
        design={<GnbDesign />}
        code={
          <>
            <GnbCode />
            <GnbSpecification />
          </>
        }
        codeBadge={isComponentLive('gnb') ? undefined : '준비 중'}
      />
    </>
  );
}
