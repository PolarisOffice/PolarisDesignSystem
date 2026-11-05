'use client';

import { color, font } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { useMedia } from '../table/cell.js';
import { ActionBarContext } from './context.js';

import type { ActionBarProps } from './types.js';

/**
 * PDS Figma `Component/Action → Action Bar` (2.0.0 신설).
 *
 * 폼·설정 화면 아래 버튼 줄. 위 구분선 line-neutral, 바탕 background-base.
 * 데스크톱: 오른쪽 정렬 · 버튼 40 · 위아래 16 · 왼쪽 안내 문구(선택)
 * 모바일(768 미만): 버튼 48 로 꽉 채운다 · 위아래 12 · 안내 문구는 숨긴다
 * 좌우 여백은 없다 — Container 안 본문 끝에 두므로 좌우는 Container 가 준다. 여백을 또 주면 버튼 끝이
 * 입력칸·카드 오른쪽 끝보다 안쪽으로 들어가 어긋나 보였다(2026-10-27 비교 화면 피드백).
 * 버튼 크기는 context 로 넘긴다 — Button 이 size 를 안 받았을 때만 따른다.
 */
const MOBILE = '(max-width: 767px)';

function ActionBarBase({ children, message, sticky = false, className, style }: ActionBarProps) {
  const mobile = useMedia(MOBILE);
  return (
    <ActionBarContext.Provider value={mobile ? { size: 48, fill: true } : { size: 40, fill: false }}>
      <div
        className={className}
        style={{
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          padding: mobile ? '12px 0' : '16px 0',
          borderTop: `1px solid ${color.lineNeutral}`,
          background: color.backgroundBase,
          fontFamily: font.family,
          ...(sticky ? { position: 'sticky', bottom: 0, zIndex: 1 } : null),
          ...style,
        }}
      >
        {message && !mobile && (
          <span style={{ flex: '1 1 auto', minWidth: 0, fontSize: font.body2Size, lineHeight: font.body2LineHeight, color: color.labelAlternative }}>{message}</span>
        )}
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', ...(mobile ? { flex: '1 1 auto' } : null) }}>{children}</div>
      </div>
    </ActionBarContext.Provider>
  );
}

export const ActionBar = withSupported(ActionBarBase, {});
