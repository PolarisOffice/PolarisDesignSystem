import Link from 'next/link';
import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import { TemplateThumb } from '@/components/docs/TemplateFrame';
import { pageMeta } from '@/lib/docs/pages';
import { TEMPLATES } from '@/templates/templates.data';
import s from './templates.module.css';

const meta = pageMeta('/templates')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** 2026-10-29 신설 — 화면 템플릿 목록 */
export default function TemplatesIndexPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>PDS 컴포넌트로 짠 화면 한 장이에요. 가장 가까운 템플릿을 골라 내용만 바꿔 쓰세요.</PageLead>
      <p>
        화면 틀(메뉴 바 · 왼쪽 메뉴 · 제목 영역 · 본문 폭)은 컴포넌트라 모든 화면에서 똑같이 움직여요. 템플릿은 그 틀에
        무엇을 어떤 순서로 채우는지 보여 주는 완성 예예요. 틀 고르는 법은 <Link href="/components/gnb">GNB</Link>, 자리별
        간격과 폭은 <Link href="/foundation/spacing">Spacing</Link> · <Link href="/foundation/grid">Grid</Link> 에 있어요.
      </p>

      <div className={s.grid}>
        {TEMPLATES.map((t) => (
          <Link key={t.slug} href={`/templates/${t.slug}`} className={s.card}>
            <div className={s.tile}>
              <TemplateThumb slug={t.slug} />
            </div>
            <div className={s.body}>
              <div className={s.name}>{t.name}</div>
              <div className={s.desc}>{t.desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
