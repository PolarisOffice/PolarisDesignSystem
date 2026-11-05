import type { MouseEventHandler, ReactNode } from 'react';

export interface ListRowProps {
  /** 제목 한 줄. Body2 14 · Medium */
  title: ReactNode;
  /** 제목 아래 설명(선택). Body3 13 · label-alternative */
  description?: ReactNode;
  /** 왼쪽 아이콘(선택). 24 크기로 넘긴다 */
  leading?: ReactNode;
  /**
   * 오른쪽에 하나 — 값 글자, Toggle, Button size={32} 중 하나.
   * 다른 화면으로 넘어가는 행은 trailing 대신 `chevron` 을 켠다.
   */
  trailing?: ReactNode;
  /** 오른쪽 끝에 이동 화살표(›). 누르면 다른 화면으로 가는 행에 쓴다 */
  chevron?: boolean;
  /** 주면 행 전체가 버튼이 된다(올렸을 때 interaction-hover). trailing 에 버튼·토글을 둔 행에는 주지 않는다 */
  onClick?: MouseEventHandler<HTMLElement>;
  /** 주면 행 전체가 링크가 된다 */
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}
