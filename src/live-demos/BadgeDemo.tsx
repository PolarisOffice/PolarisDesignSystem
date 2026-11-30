'use client';

import { Badge } from '@polarisoffice/pds-react';

/** 가이드 견본용 — Figma 의 Size(md · sm · xs) × Tone 6색. 2.0.0 부터 읽기만 하는 라벨이라 누름 상태가 없다 */
const TONES = [
  ['neutral', '편집자'],
  ['red', 'New'],
  ['blue', 'Update'],
  ['green', '완료'],
  ['orange', '점검 중'],
  ['purple', '베타'],
] as const;

export default function BadgeDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {(['md', 'sm'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {TONES.map(([tone, label]) => (
            <Badge key={tone} size={size} tone={tone}>{label}</Badge>
          ))}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        {TONES.map(([tone]) => (
          <Badge key={tone} size="xs" tone={tone}>N</Badge>
        ))}
      </div>
    </div>
  );
}
