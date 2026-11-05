'use client';

import { Badge } from '@polarisoffice/pds-react';

/** 가이드 견본용 — Figma 의 Size = md / sm 두 변형. 2.0.0 부터 읽기만 하는 라벨이라 누름 상태가 없다 */
export default function BadgeDemo() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge>편집자</Badge>
      <Badge size="sm">편집자</Badge>
    </div>
  );
}
