import type { ReactNode } from 'react';

export interface ActionBarProps {
  /**
   * 버튼들. 보조 버튼(variant="default")을 먼저, 주 버튼(primary) 하나를 맨 끝에 둔다.
   * 버튼 크기는 주지 않는다 — ActionBar 가 데스크톱 40, 모바일 48 로 맞춘다.
   */
  children: ReactNode;
  /** 왼쪽 안내 문구(선택). 데스크톱에서만 보인다 — 예: 저장하지 않은 변경이 있어요 */
  message?: ReactNode;
  /** 화면(스크롤 영역) 아래에 붙인다. 긴 폼·설정 화면에 쓴다 */
  sticky?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
