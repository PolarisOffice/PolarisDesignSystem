import { readFileSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageLead from '@/components/docs/PageLead';
import DocTabs from '@/components/docs/DocTabs';
import { H2 } from '@/components/docs/Heading';
import UsageGrid from '@/components/docs/UsageGrid';
import SpecTable from '@/components/docs/SpecTable';
import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { CodePanel } from '@/components/docs/CodeTools';
import { TemplatePreview } from '@/components/docs/TemplateFrame';
import TemplateHowTo from '@/components/docs/TemplateHowTo';
import { highlight } from '@/lib/docs/highlight';
import { TEMPLATES, templateBySlug, type TemplateMeta } from '@/templates/templates.data';
import cs from '@/components/docs/CodeExample.module.css';
import s from '../templates.module.css';

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = templateBySlug((await params).slug);
  return t ? { title: t.name, description: t.desc } : {};
}

const FRAME_LABEL = { 1: '화면 틀 1 · 상단 메뉴형', 2: '화면 틀 2 · 왼쪽 메뉴형' } as const;

function TemplateDesign({ t }: { t: TemplateMeta }) {
  return (
    <>
      <H2>언제 써요</H2>
      <p>{t.when}</p>
      <ul>
        {t.notFor.map(([slug, why]) => (
          <li key={slug}>
            {why} → <Link href={`/templates/${slug}`}>{templateBySlug(slug)?.name}</Link>
          </li>
        ))}
      </ul>

      <H2>화면 구조</H2>
      <p>
        위에서 아래 순서예요. 틀은 {FRAME_LABEL[t.frame]}이에요(<Link href="/components/gnb">GNB</Link> 의 화면 틀).
      </p>
      <ol className={s.structure}>
        {t.structure.map((st) => (
          <li key={st.title}>
            <strong>{st.title}</strong>
            <span>{st.desc}</span>
          </li>
        ))}
      </ol>

      <H2>쓰는 컴포넌트</H2>
      <p className={s.chips}>
        {t.components.map((c) =>
          c.slug ? (
            <Link key={c.name} href={`/components/${c.slug}`} className={s.chip}>
              {c.name}
            </Link>
          ) : (
            <span key={c.name} className={s.chip}>
              {c.name}
            </span>
          ),
        )}
      </p>

      <H2>Guidelines</H2>
      <UsageGrid do={t.do} dont={t.dont} />

      <H2>좁은 화면에서</H2>
      <ul>
        {t.small.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>

    </>
  );
}

function TemplateCode({ t, code }: { t: TemplateMeta; code: string }) {
  return (
    <>
      <H2>쓰는 법</H2>
      <TemplateHowTo slug={t.slug} name={t.name} />

      <H2>Template code</H2>
      <p>
        파일 하나예요. 위 미리보기가 이 코드를 그대로 그려요. 견본 데이터(상수)를 앱 데이터로 바꿔 쓰세요.
      </p>
      <div className={cs.card}>
        <CodePanel code={code} label={`template-${t.slug}`} clampable>
          {highlight(code)}
        </CodePanel>
      </div>

      <H2>Specification</H2>
      <SpecTable
        caption="자리별 값"
        columns={[
          { key: 'area', header: '자리', width: '36%' },
          { key: 'value', header: '값', width: '64%' },
        ]}
        rows={t.spec.map((r) => ({ area: r.area, value: r.value }))}
      />

      <ImplementationNotes items={t.notes} />
    </>
  );
}

/** 2026-10-29 신설 — 화면 템플릿 상세. 미리보기는 탭 위에 고정(시안 A) */
export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = templateBySlug(slug);
  if (!t) notFound();
  // 미리보기와 같은 파일을 Code 탭에 그대로 싣는다(빌드 때 읽음)
  const code = readFileSync(path.join(process.cwd(), 'src/templates', `${slug}.tsx`), 'utf8');

  return (
    <>
      <h1>{t.name}</h1>
      <PageLead>{t.lead}</PageLead>
      <TemplatePreview slug={t.slug} name={t.name} states={t.states} />
      <DocTabs design={<TemplateDesign t={t} />} code={<TemplateCode t={t} code={code} />} />
    </>
  );
}
