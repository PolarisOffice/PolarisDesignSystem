'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';

import { color, shadow, spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { CloseIcon } from '../../icons/index.js';
import { useMedia } from '../table/cell.js';
import { AppShellContext, GNB_HEIGHT, NAV_MOBILE } from './context.js';

import type { AppShellProps } from './types.js';

/**
 * 화면 틀 — GNB 와 LNB 를 합친다(2.0.0 신설, 2026-10-27 결정).
 *
 * - 틀 1 · 상단 메뉴형: 메뉴 5개 이하 → `<AppShell gnb={<Gnb items={…} />}>` (LNB 없음)
 * - 틀 2 · 왼쪽 메뉴형: 메뉴 6개 이상 · 묶음 → `<AppShell gnb={<Gnb />} lnb={<Lnb sections={…} />}>` (GNB 메뉴 없음)
 * GNB 는 위에 붙고(sticky), LNB 는 GNB 아래 왼쪽에 붙어 따로 스크롤된다. 960 이하는 LNB 를 숨기고
 * GNB 햄버거가 왼쪽 서랍(딤 + 320)으로 연다 — 가이드 사이트와 같은 지점. 항목을 고르면 닫힌다.
 */
function AppShellBase({ gnb, lnb, children, className, style }: AppShellProps) {
  const mobile = useMedia(NAV_MOBILE);
  const [open, setOpen] = useState(false);
  const hasLnb = lnb != null && lnb !== false;

  useEffect(() => {
    if (!mobile) setOpen(false);
  }, [mobile]);

  // 서랍이 열린 동안: Esc 로 닫고, 뒤 본문은 스크롤되지 않게
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const ctx = useMemo(
    () => ({ mobile, hasLnb, openNav: () => setOpen(true), closeNav: () => setOpen(false), inDrawer: false }),
    [mobile, hasLnb],
  );

  return (
    <AppShellContext.Provider value={ctx}>
      <div className={className} style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: color.backgroundBase, ...style }}>
        {gnb}
        <div style={{ display: 'flex', flex: '1 1 auto', minHeight: 0 }}>
          {hasLnb && !mobile && (
            <div style={{ position: 'sticky', top: GNB_HEIGHT, alignSelf: 'flex-start', height: `calc(100dvh - ${GNB_HEIGHT}px)`, flexShrink: 0 }}>{lnb}</div>
          )}
          <main style={{ flex: '1 1 auto', minWidth: 0 }}>{children}</main>
        </div>
      </div>
      {mobile &&
        open &&
        hasLnb &&
        createPortal(
          <AppShellContext.Provider value={{ ...ctx, inDrawer: true }}>
            <div aria-hidden onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: color.layerOverlay, zIndex: 900 }} />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="메뉴"
              style={{ position: 'fixed', top: 0, bottom: 0, left: 0, display: 'flex', flexDirection: 'column', width: 'min(320px, 85vw)', background: color.backgroundBase, boxShadow: shadow.lg, zIndex: 1000 }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', padding: `${spacing.sm} ${spacing.sm} 0` }}>
                <button
                  type="button"
                  aria-label="메뉴 닫기"
                  autoFocus
                  onClick={() => setOpen(false)}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, padding: 0, border: `1px solid ${color.lineNeutral}`, borderRadius: 999, background: 'transparent', color: color.labelNeutral, cursor: 'pointer' }}
                >
                  <CloseIcon size={16} />
                </button>
              </div>
              <div style={{ flex: '1 1 auto', minHeight: 0 }}>{lnb}</div>
            </div>
          </AppShellContext.Provider>,
          document.body,
        )}
    </AppShellContext.Provider>
  );
}

export const AppShell = withSupported(AppShellBase, {});
