'use client';

import { useState } from 'react';
import { Textarea } from '@polarisoffice/pds-react';

/** 제어 모드 견본 — value + onChange 로 바깥 상태와 묶는다 */
export function TextareaControlledDemo() {
  const [value, setValue] = useState('');
  return (
    <div style={{ width: 360 }}>
      <Textarea
        placeholder="어디에 쓰려는지 알려 주세요"
        maxLength={500}
        showCount
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}
