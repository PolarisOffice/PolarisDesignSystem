'use client';

import { ListRow } from '../../components/list-row/index.js';
import { Stack } from '../../components/stack/index.js';

import type { CSSProperties, ReactNode } from 'react';

const Glyph = ({ d }: { d: string }) => (
  <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const CIRCLE = 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z';
const CHECK = <Glyph d={`${CIRCLE}M8.5 12l2.5 2.5 4.5-5`} />;
const ALERT = <Glyph d={`${CIRCLE}M12 8v4.5M12 16h.01`} />;

/**
 * 완료 · 오류 템플릿 — 일을 마쳤거나 더 갈 수 없을 때 화면 가운데 한 덩어리로 알린다(신청 완료 · 권한 없음 · 없는 페이지 · 점검 중).
 * 동그라미 아이콘 → 제목 · 설명 → 요약(있으면) → 버튼. 내용 폭 480, GNB 아래 남은 높이의 가운데.
 * 화면 틀(GNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface ResultTemplateProps {
  /** success = 초록 체크(완료). neutral = 회색(권한 없음 · 없는 페이지 · 점검) — 오류를 빨갛게 칠해 겁주지 않는다 */
  tone?: 'success' | 'neutral';
  /** 동그라미 안 아이콘(32). 없으면 success 는 체크, neutral 은 느낌표 */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** 요약 줄. 예: [{ title: '신청 번호', trailing: 'REQ-2026-1102' }] */
  summary?: { title: ReactNode; trailing: ReactNode }[];
  /** 버튼들. 주 버튼은 하나, 오른쪽에 */
  actions?: ReactNode;
}

export function ResultTemplate({ tone = 'neutral', icon, title, description, summary, actions }: ResultTemplateProps) {
  const ok = tone === 'success';
  const circle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: ok ? 'color-mix(in srgb, var(--color-state-success) 14%, transparent)' : 'var(--color-fill-normal)',
    color: ok ? 'var(--color-state-success)' : 'var(--color-label-neutral)',
  };
  return (
    // ponytail: GNB 높이 58 을 빼서 가운데 — GNB 높이가 바뀌면 같이 바꾼다
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 'calc(100dvh - 58px)', padding: 'var(--spacing-xl) var(--spacing-md) var(--spacing-4xl)' }}>
      <Stack gap="xl" align="center" style={{ width: '100%', maxWidth: 480, textAlign: 'center' }}>
        <Stack gap="md" align="center">
          <span style={circle}>{icon ?? (ok ? CHECK : ALERT)}</span>
          <Stack gap="2xs" align="center">
            <h1 style={{ margin: 0, fontSize: 'var(--typography-heading2-font-size)', lineHeight: 'var(--typography-heading2-line-height)', fontWeight: 700, color: 'var(--color-label-normal)' }}>
              {title}
            </h1>
            {description && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--color-label-alternative)' }}>{description}</p>}
          </Stack>
        </Stack>
        {summary && summary.length > 0 && (
          <div style={{ width: '100%', padding: '8px 0', border: '1px solid var(--color-line-neutral)', borderRadius: 'var(--radius-md)', textAlign: 'left' }}>
            {summary.map((r, i) => (
              <ListRow key={i} title={r.title} trailing={r.trailing} />
            ))}
          </div>
        )}
        {actions && <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-2xs)', flexWrap: 'wrap' }}>{actions}</div>}
      </Stack>
    </div>
  );
}
