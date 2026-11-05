import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { pageMeta } from '@/lib/docs/pages';
import { isComponentLive } from '@/lib/docs/package';
import CardDesign, { CardSpecification } from './card.design';
import CardCode from './card.code';

const meta = pageMeta('/components/card')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2.0.0 신설 (피그마 Contents → Card) */
export default function CardPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>정보 한 묶음을 담는 면이에요. 파일, 숫자 타일, 공지, 고르는 카드를 모두 이 카드 하나로 만들어요.</PageLead>
      <DocTabs
        design={<CardDesign />}
        code={
          <>
            <CardCode />
            <CardSpecification />
          </>
        }
        codeBadge={isComponentLive('card') ? undefined : '준비 중'}
      />
    </>
  );
}
