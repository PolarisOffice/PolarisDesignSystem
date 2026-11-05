import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';

export interface GnbItem {
  label: ReactNode;
  /** 주면 링크(<a>), 없으면 버튼 */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** 지금 화면 — 진한 글자(label-normal), aria-current="page" */
  active?: boolean;
}

export interface GnbProps {
  /** 왼쪽 앱 이름·로고. 글자는 Body1 16 · Bold 로 맞춰지므로 크기를 따로 주지 않는다. 로고는 24 */
  brand: ReactNode;
  /**
   * 가운데 메뉴. **5개 이하**일 때만 둔다(화면 틀 1 · 상단 메뉴형).
   * 6개 이상이거나 묶음이 있으면 비워 두고 LNB 에 둔다(화면 틀 2).
   */
  items?: GnbItem[];
  /** 오른쪽 도구(검색 · 알림 · 내 정보). 테두리 없는 IconButton size 32 를 쓴다 */
  actions?: ReactNode;
  /** 화면 맨 위에 붙어 따라온다. 기본 true */
  sticky?: boolean;
  className?: string;
  style?: CSSProperties;
}
