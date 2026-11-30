import type { ReactNode } from 'react';

export interface MenuItemProps {
  /** 한 줄로 끝나는 레이블. 아이템 안에 복잡한 UI 를 넣지 않는다 */
  /** 항목 텍스트. `children` 으로 줘도 된다 — 문서 예제는 children 형태를 쓴다 */
  label?: ReactNode;
  children?: ReactNode;
  /**
   * 왼쪽 아이콘. 16 크기 선 아이콘을 넣는다. 주면 체크 자리 대신 이 자리를 쓰고, 선택은 배경으로만 보인다.
   * 기능 메뉴에는 이모지를 쓰지 않는다 — 기기마다 모양 · 색이 달라 일관성이 깨진다(2026-11-03). 이모지는 안내 · 축하 문구에서만
   */
  icon?: ReactNode;
  /**
   * 레이블 아래 한 줄 설명. 주면 두 줄 항목이 된다(제목 14 Medium · 설명 13, 설명 한 줄이면 높이 59).
   * 기능을 고르는 메뉴(GNB 펼침·만들기 메뉴)에 쓴다. 두 줄을 넘으면 말줄임.
   */
  description?: ReactNode;
  /**
   * 선택됨. 좌측 체크가 켜지고 글자가 진해진다. 아이콘을 주면 체크 없이 배경만 바뀐다.
   * 선택 바탕·글자 색은 CSS 변수 `--pds-menu-selected-bg` · `--pds-menu-selected-color` 로
   * 바꿀 수 있다(기본 interaction-pressed · label-normal). Menu 의 className 이나 앱 전역에 건다.
   */
  selected?: boolean;
  disabled?: boolean;
  /** 좌측 체크 자리를 비워 둘지. 체크 쓰는 메뉴에서는 정렬을 위해 유지한다 */
  hideCheck?: boolean;
  /** 우측 화살표 — 하위 메뉴가 있을 때 */
  hasSubmenu?: boolean;
  onClick?: () => void;
}

export interface MenuProps {
  children: ReactNode;
  /**
   * 컨테이너 너비. **고정 px 를 쓰지 않는 것이 규칙**이라 기본은 부모를 채운다 —
   * 부모 쪽에서 폭을 정한다.
   */
  width?: number | string;
  /** 넘치면 스크롤한다. 기본은 항목 7개 높이(한 줄 항목 228 · 설명 항목이 있으면 445) */
  maxHeight?: number;
  className?: string;
}
