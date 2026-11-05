import { color, font, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { CSSProperties } from 'react';
import type { StatusBadgeProps, StatusBadgeTone } from './types.js';

/**
 * PDS Figma `Component/Contents → Status Badge` (2.0.0 신설).
 *
 * 상태를 보여 주는 배지 — 누를 수 없다(눌러서 켜고 끄는 건 Chip type="select").
 * 회색 면(fill-neutral) 위에 상태색 점 6 과 기본 글자색(label-neutral). 높이 24, Caption1 12 · Medium.
 * 글자를 상태색으로 칠하지 않는다 — 흰 바탕 위 상태색 글자는 대비가 3.2~3.6 이라 작은 글자 기준 4.5 에 못 미친다.
 */
const DOT: Record<StatusBadgeTone, string> = {
  neutral: color.labelAssistive,
  info: color.stateInfo,
  success: color.stateSuccess,
  warning: color.stateWarning,
  error: color.stateError,
};

const base: CSSProperties = {
  boxSizing: 'border-box',
  display: 'inline-flex',
  alignItems: 'center',
  gap: spacing['6'],
  height: 24,
  padding: '0 10px 0 8px',
  borderRadius: 99,
  background: color.fillNeutral,
  color: color.labelNeutral,
  fontFamily: font.family,
  fontSize: font.caption1Size,
  fontWeight: 500,
  lineHeight: font.caption1LineHeight,
  whiteSpace: 'nowrap',
  verticalAlign: 'middle',
};

function StatusBadgeBase({ children, tone = 'neutral', className, style }: StatusBadgeProps) {
  return (
    <span className={className} style={{ ...base, ...style }}>
      <span aria-hidden style={{ width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: DOT[tone] ?? DOT.neutral }} />
      {children}
    </span>
  );
}

export const StatusBadge = withSupported(StatusBadgeBase, { tone: Object.keys(DOT), sampleLabel: '완료' });
