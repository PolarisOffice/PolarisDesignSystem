import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TEMPLATES } from '@/templates/templates.data';
import TemplateScreen from './TemplateScreen';

/**
 * 템플릿 화면 단독 — 문서 틀(헤더 · 사이드바) 없이 템플릿만 그린다.
 * 상세 페이지 미리보기가 iframe 으로 띄우고, "새 창에서 보기" 가 직접 연다.
 * iframe 폭이 곧 화면 폭이라 GNB 햄버거(960 이하) 같은 반응형이 실제로 바뀐다.
 */
export const metadata: Metadata = { title: '템플릿 미리보기', robots: { index: false } };

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export default async function TemplateViewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!TEMPLATES.some((t) => t.slug === slug)) notFound();
  return (
    <Suspense>
      <TemplateScreen slug={slug} />
    </Suspense>
  );
}
