import type { CSSProperties, ReactNode } from 'react';

export interface AppShellProps {
  /** 맨 위 GNB — `<Gnb />` */
  gnb: ReactNode;
  /**
   * 왼쪽 LNB — `<Lnb />`(선택). 메뉴가 6개 이상이거나 묶음이 있을 때(화면 틀 2).
   * 그때 GNB 에는 items 를 주지 않는다. 960 이하에서는 숨기고 GNB 햄버거가 서랍으로 연다
   */
  lnb?: ReactNode;
  /** 화면 본문 — 안에서 Container 로 폭을 정한다 */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
