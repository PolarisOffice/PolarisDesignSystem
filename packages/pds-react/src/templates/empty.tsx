import { Stack } from '../components/stack/index.js';

import type { ReactNode } from 'react';

/** 비었을 때 — 가운데 제목 · 설명 · 버튼(있으면). 표가 아닌 목록(카드 · 글 줄)용. 표는 TableEmpty */
export interface TemplateEmpty {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function EmptyBlock({ title, description, action }: TemplateEmpty) {
  return (
    <Stack gap="3xs" align="center" style={{ padding: '80px 0', textAlign: 'center' }}>
      <strong style={{ fontSize: 14, color: 'var(--color-label-normal)' }}>{title}</strong>
      {description && <span style={{ fontSize: 13, color: 'var(--color-label-alternative)' }}>{description}</span>}
      {action && <div style={{ marginTop: 'var(--spacing-sm)' }}>{action}</div>}
    </Stack>
  );
}
