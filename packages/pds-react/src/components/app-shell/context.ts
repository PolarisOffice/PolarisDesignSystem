'use client';

import { createContext, useContext } from 'react';

/**
 * 화면 틀(AppShell) 안의 GNB·LNB 가 서로를 안다 — 좁은 화면에서 GNB 햄버거가 LNB 서랍을 연다.
 * AppShell 밖에서 단독으로 쓰면 null 이고, 각자 스스로 판단한다.
 */
export interface AppShellState {
  /** 좁은 화면(960 이하) — LNB 를 숨기고 서랍으로 연다 */
  mobile: boolean;
  /** 이 틀에 LNB 가 있는가 — 있으면 GNB 햄버거가 LNB 서랍을 연다 */
  hasLnb: boolean;
  openNav: () => void;
  closeNav: () => void;
  /** 서랍 안에 그려지는 중 — LNB 는 접힌 레일이어도 펼쳐서 그린다 */
  inDrawer: boolean;
}

export const AppShellContext = createContext<AppShellState | null>(null);
export const useAppShell = () => useContext(AppShellContext);

/** GNB 높이 — LNB 의 sticky 기준선과 짝 */
export const GNB_HEIGHT = 56;
/** 가이드 사이트와 같은 지점 — 이하에서 GNB 메뉴·LNB 를 햄버거 서랍으로 */
export const NAV_MOBILE = '(max-width: 960px)';
