'use client';

import { useSearchParams } from 'next/navigation';
import { TEMPLATE_SCREENS } from '@/templates';

/** ?state= 로 미리보기 상태(빈 상태 · 오류 …)를 받는다 — 정적 빌드라 서버가 아니라 여기서 읽는다 */
export default function TemplateScreen({ slug }: { slug: string }) {
  const state = useSearchParams().get('state') ?? undefined;
  const Screen = TEMPLATE_SCREENS[slug];
  return Screen ? <Screen key={state} state={state} /> : null;
}
