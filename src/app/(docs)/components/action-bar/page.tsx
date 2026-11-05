import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import ActionBarDesign, { ActionBarSpecification } from './action-bar.design';
import ActionBarCode from './action-bar.code';

const meta = pageMeta('/components/action-bar')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Action → Action Bar) */
export default function ActionBarPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>폼·설정 화면 아래 버튼 줄이에요. 저장·취소 버튼의 자리와 크기가 화면마다 같아져요.</PageLead>
      <DocTabs
        design={<ActionBarDesign />}
        code={
          <>
            <ActionBarCode />
            <ActionBarSpecification />
          </>
        }
        codeBadge={isComponentLive('action-bar') ? undefined : '준비 중'}
      />
    </>
  );
}
