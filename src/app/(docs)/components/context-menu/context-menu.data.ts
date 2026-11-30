/** Context & Menu Item 스펙 — 원본 `docs/components/context-menu.md` */

export const MENU_ANATOMY = [
  {
    n: '01',
    title: 'Container (Menu List)',
    desc: '항목을 담는 상자. 그림자로 화면 위에 떠 보여요.',
  },
  {
    n: '02',
    title: 'Menu Item (Check Icon + Label)',
    desc: '체크 아이콘과 레이블. 마우스를 올리면 배경이 채워져요',
  },
  { n: '03', title: 'Divider', desc: '그룹을 나누는 얇은 선. 필요할 때만' },
] as const;

/** 아이템 구성 케이스 — Figma 1054:24690 Case 밴드 (case1·case2 는 2026-08-21 추가분).
 *  2026-08-28: 텍스트 나열 → 버튼 Hierarchy 형 케이스 블록으로 개편, sample 은 기존
 *  인라인 견본(디자인 탭)을 데이터로 이동한 것(값 동일·창작 없음). */
/** 설명 항목(Case 4)의 아이콘 — design 탭이 패키지 아이콘으로 바꿔 그린다. 이모지는 글자 그대로 */
export type MenuCaseIcon = 'search' | 'download' | 'calendar' | { emoji: string };

export interface MenuCaseItem {
  label: string;
  /** 설명 항목(2026-10-29): 왼쪽 아이콘 + 레이블 아래 한 줄 설명 */
  icon?: MenuCaseIcon;
  description?: string;
  /** true 면 체크 자리 유지(선택 목록) — false/미지정이면 hideCheck 렌더 */
  check?: boolean;
  selected?: boolean;
  submenu?: boolean;
}

export const MENU_CASES: readonly { n: string; title: string; desc: string; sample: readonly MenuCaseItem[] }[] = [
  {
    n: '01',
    title: 'Case 1 · 텍스트 전용',
    desc: '레이블만. 선택 표시가 필요 없는 명령 목록이에요.',
    sample: [
      { label: '새 문서' },
      { label: '열기' },
      { label: '저장' },
    ],
  },
  {
    n: '02',
    title: 'Case 2 · 텍스트 + 우측 체브론',
    desc: '하위 메뉴로 진입하는 항목. 우측에 체브론을 둬요.',
    sample: [
      { label: '내보내기', submenu: true },
      { label: '공유', submenu: true },
      { label: '최근 문서', submenu: true },
    ],
  },
  {
    n: '03',
    title: 'Case 1+2 · 혼용',
    desc: '하위 메뉴가 있는 항목과 없는 항목이 섞여요. 체브론 유무가 곧 더 들어갈 수 있는지의 신호예요.',
    sample: [
      { label: '이름 바꾸기' },
      { label: '내보내기', submenu: true },
      { label: '삭제' },
    ],
  },
  {
    n: '04',
    title: 'Case 3 · 체크 + 텍스트',
    desc: '현재 값을 표시하는 선택 목록. 거의 단독으로 쓰고, 체크 자리는 항상 남겨 정렬을 지켜요.',
    sample: [
      { label: '자동 저장', check: true, selected: true },
      { label: '맞춤법 검사', check: true },
      { label: '다크 모드', check: true },
    ],
  },
  {
    n: '05',
    title: 'Case 4 · 아이콘 + 설명',
    desc: '기능을 고르는 메뉴. 항목마다 아이콘과 한 줄 설명을 붙여요. GNB 에서 펼치는 메뉴나 만들기 메뉴에 써요.',
    sample: [
      { label: '문서 찾기', icon: 'search', description: '제목과 내용으로 찾아요.' },
      { label: 'PDF로 내려받기', icon: 'download', description: '지금 문서를 PDF로 저장해요.' },
      { label: '일정 만들기', icon: 'calendar', description: '문서 내용으로 일정을 잡아요.' },
    ],
  },
];

/** Multi-column + Scroll 프리뷰 견본 (2026-08-28 디자인 검토 반영 — Design 탭 실물 프리뷰용).
 *  이 절엔 예문이 따로 없어 Demo 탭(ScrollDemo)·Figma 견본과 같은 'Text N' 플레이스홀더를
 *  쓴다(창작 없음). 멀티 컬럼 2열×5행, 스크롤 12개 — 12개는 ScrollDemo 와 동일한 수. */
export const MENU_MULTI_COLUMNS: readonly (readonly string[])[] = [0, 1].map((col) =>
  Array.from({ length: 5 }, (_, i) => `Text ${col * 5 + i + 1}`),
);
export const MENU_SCROLL_ITEMS: readonly string[] = Array.from({ length: 12 }, (_, i) => `Text ${i + 1}`);

export const MENU_USAGE = {
  do: [
    '너비는 놓인 자리의 폭에 맞추기',
    '항목이 많으면 높이를 제한하고 스크롤',
    '그룹 구분이 필요하면 Divider',
    '선택된 항목은 Selected 로 표시',
    '기능을 고르는 메뉴는 아이콘과 한 줄 설명을 붙이기(Case 4)',
    '선택 색은 필요하면 제품에 맞춰 바꾸기(기본은 회색 바탕)',
  ],
  dont: [
    '한 메뉴에 10개 이상(그룹 분리 검토)',
    '아이템 안에 이미지·버튼 같은 복잡한 UI(설명은 한 줄까지)',
    '설명 항목과 한 줄 항목을 한 메뉴에 섞기',
    '기능 메뉴에 이모지 쓰기(이모지는 안내 · 축하 문구에서만)',
    '고정 너비 지정',
  ],
} as const;

export const MENU_LIST_SPEC = [
  { prop: 'background', value: '--color-background-base (#ffffff)', desc: '' },
  { prop: 'border-radius', value: '8px', desc: '설명 항목이 있으면 12px (항목 8 + 안쪽 4)' },
  { prop: 'box-shadow', value: '0 2px 6px rgba(0,0,0,0.06)', desc: 'shadow/shadow-md' },
  { prop: 'padding', value: '4px', desc: '아이템 간 gap: 4px' },
  { prop: 'width', value: 'fill (부모 기준)', desc: '고정 너비 사용 금지' },
  { prop: 'max-height (scroll)', value: '228px', desc: '항목 7개(패딩 포함). 설명 항목이 있으면 445px. 초과 시 overflow-y: auto' },
] as const;

/** 상태별로 값이 갈리는 행 + 공통 행이 한 표에 섞여 있다 — 원본 구조 유지 */
export const MENU_ITEM_STATEFUL = [
  {
    prop: 'background',
    default: '#ffffff',
    hover: '--color-interaction-hover (#f2f4f6)',
    selected: '--color-interaction-pressed (#e8ebed)',
  },
  {
    prop: 'color',
    default: '--color-label-neutral (#454c53)',
    hover: '--color-label-neutral (#454c53)',
    selected: '--color-label-normal (#26282b)',
  },
  { prop: 'font-weight', default: '400', hover: '400', selected: '500' },
] as const;

/** 선택 색 바꾸기(2026-10-29 결정 — 기본은 회색, 제품이 필요하면 바꾼다) */
export const MENU_SELECTED_VARS = [
  { prop: '--pds-menu-selected-bg', value: '기본 --color-interaction-pressed', desc: '선택 항목 바탕' },
  { prop: '--pds-menu-selected-color', value: '기본 --color-label-normal', desc: '선택 항목 글자(설명 항목은 제목)' },
] as const;

/** 설명 항목(icon + description) — 피그마 MenuItem Type=Description */
export const MENU_RICH_ITEM_SPEC = [
  { prop: 'height', value: '내용에 맞춤', desc: '설명 한 줄이면 59px' },
  { prop: 'padding', value: '8px 12px', desc: '' },
  { prop: 'border-radius', value: '8px', desc: '' },
  { prop: 'icon', value: '16px', desc: '제목 첫 줄(21px) 가운데' },
  { prop: 'icon-text gap', value: '12px', desc: '' },
  { prop: 'title', value: 'Body2 14px · 500 · --color-label-normal', desc: '한 줄, 넘치면 말줄임' },
  { prop: 'description', value: 'Body3 13px · 400 · --color-label-alternative', desc: '제목과 사이 2px, 두 줄까지' },
  { prop: 'selected', value: '바탕만 바뀜', desc: '체크 아이콘 없음' },
] as const;

export const MENU_ITEM_COMMON = [
  { prop: 'height', value: '28px' },
  { prop: 'padding', value: '6px' },
  { prop: 'border-radius', value: '6px' },
  { prop: 'font-size', value: '13px (font-size/xs)' },
  { prop: 'check icon size', value: '16×16px' },
  { prop: 'submenu chevron size', value: '16×16px (우측, Case 2)' },
  { prop: 'icon-label gap', value: '8px' },
] as const;
