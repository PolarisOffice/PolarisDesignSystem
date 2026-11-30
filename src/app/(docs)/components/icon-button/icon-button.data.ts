/**
 * IconButton 스펙 — Design 탭 표와 Code 탭 스니펫의 단일 소스.
 * 값은 패키지 `icon-button/index.tsx`(SIZES · controlRadius)와 Figma `Action → IconButton`(4527:8230)에서 가져왔다.
 */

/** 변형 — { name, label, usage } 는 pds.md 의 "변형별 용도" 로도 실린다 */
export const ICON_BUTTON_VARIANTS = [
  { name: 'ghost', label: 'Ghost', usage: '평소 면이 없고 마우스를 올리면 회색 면이 깔려요. 기본이에요. GNB · 카드 · 목록처럼 버튼이 여럿 놓이는 자리에 써요.' },
  { name: 'filled', label: 'Filled', usage: '회색 면이 늘 있어요. 툴바처럼 버튼임을 바로 보여야 할 때 써요.' },
] as const;

export const ICON_BUTTON_SIZES = [
  { size: 40, icon: 24, radius: 8, radiusToken: 'radius-sm', usage: '페이지 헤더 · 툴바처럼 큰 자리' },
  { size: 32, icon: 20, radius: 8, radiusToken: 'radius-sm', usage: 'GNB 도구 · 팝업 닫기 · 표 위 도구' },
  { size: 28, icon: 16, radius: 6, radiusToken: 'radius-xs', usage: '카드 · 목록 한 줄 안의 더보기' },
] as const;

/** State 표 — 실물 프리뷰는 Design 탭이 style 로 그 상태의 면을 덮어 그린다 */
export const ICON_BUTTON_STATES = [
  { state: 'Default', desc: 'Ghost 는 면 없음, Filled 는 fill-normal' },
  { state: 'Hover', desc: 'Ghost 는 interaction-hover, Filled 는 fill-strong' },
  { state: 'Pressed', desc: '누르는 동안 interaction-pressed' },
  { state: 'Disabled', desc: '전체 40% 로 흐리게, 누를 수 없어요' },
] as const;

export const ICON_BUTTON_TOKENS = [
  { prop: 'Icon color', token: '--color-label-neutral', value: '#454c53' },
  { prop: 'Ghost hover', token: '--color-interaction-hover', value: '#f2f4f6' },
  { prop: 'Filled', token: '--color-fill-normal', value: '#f2f4f6' },
  { prop: 'Filled hover', token: '--color-fill-strong', value: '#e8ebed' },
  { prop: 'Pressed', token: '--color-interaction-pressed', value: '#e8ebed' },
  { prop: 'Radius 40 · 32', token: '--radius-sm', value: '8px' },
  { prop: 'Radius 28', token: '--radius-xs', value: '6px' },
  { prop: 'Disabled opacity', token: '—', value: '40%' },
] as const;

export const ICON_BUTTON_ANATOMY = [
  { n: '01', title: 'Container', desc: '정사각 버튼 면. 크기는 40 · 32 · 28 이고 모서리는 같은 높이의 Button 과 같아요.' },
  { n: '02', title: 'Icon', desc: '가운데 아이콘. 레이블이 없으니 같은 높이의 Button 보다 한 단계 커요 — 40 에 24, 32 에 20, 28 에 16. 크기는 버튼이 정해요.' },
] as const;

export interface IconButtonCaseSample {
  icons: ('search' | 'user' | 'more' | 'download' | 'filter' | 'close')[];
  size: 40 | 32 | 28;
  variant?: 'ghost' | 'filled';
}

/** Case — 패키지 안에서 IconButton 을 쓰는 실제 자리(GNB · Popup · Card · Table) */
export const ICON_BUTTON_CASES: readonly { n: string; title: string; desc: string; sample: IconButtonCaseSample }[] = [
  {
    n: '01',
    title: '화면 맨 위 도구',
    desc: 'GNB 오른쪽 검색 · 내 정보처럼 자주 쓰는 도구를 32 Ghost 로 나란히 둬요.',
    sample: { icons: ['search', 'user'], size: 32 },
  },
  {
    n: '02',
    title: '툴바',
    desc: '표 위 내려받기 · 거르기처럼 버튼임을 늘 보여야 하는 자리는 Filled 로 둬요.',
    sample: { icons: ['download', 'filter'], size: 32, variant: 'filled' },
  },
  {
    n: '03',
    title: '카드 · 목록 더보기',
    desc: '한 줄 안의 더보기는 28 Ghost 에 아이콘 16 이에요. 누르면 메뉴를 열어요.',
    sample: { icons: ['more'], size: 28 },
  },
];

export const ICON_BUTTON_GUIDELINES = [
  '레이블이 없으니 aria-label 을 꼭 주고, 마우스를 올리면 같은 문구의 Tooltip 이 뜨게 해요.',
  '삭제처럼 되돌릴 수 없는 동작에는 쓰지 않아요. 레이블이 있는 Button 을 써요.',
  '아이콘 크기는 버튼이 정해요(40 에 24, 32 에 20, 28 에 16). 아이콘에 size 를 적지 않아요.',
  '옆에 놓는 컨트롤과 같은 높이를 골라요. 32 Button 옆에는 32 IconButton 이에요.',
] as const;
