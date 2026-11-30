import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import BadgeDesign, { BadgeSpecification } from './badge.design';
import BadgeCode from './badge.code';

const meta = pageMeta('/components/badge')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.1.0 페이지 신설 (피그마 Contents → Badge 문서 — badge · PillBadge 를 한 페이지에, 피그마와 같은 묶음) */
export default function BadgePage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>역할 · 분류 · 새 기능처럼 읽기만 하는 짧은 라벨이에요. 누를 수 없고, 색으로 구분해요. 옅은 네모(Badge)와 진한 알약(Pill Badge) 두 가지예요.</PageLead>
      <DocTabs
        design={<BadgeDesign />}
        code={
          <>
            <BadgeCode />
            <BadgeSpecification />
          </>
        }
        codeBadge={isComponentLive('badge') ? undefined : '준비 중'}
      />
    </>
  );
}
