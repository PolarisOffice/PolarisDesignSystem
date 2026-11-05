/** GNB 스펙 — 정본: Figma Action → GNB(2.0.0 신설, 2026-10-27 시안 A · PDS 가이드 사이트 상단 바) */

export const GNB_ANATOMY = [
  { n: '01', title: 'Brand', desc: '앱 이름 · 로고. 왼쪽' },
  { n: '02', title: 'Menu', desc: '메뉴 5개 이하일 때만. 화면 가운데' },
  { n: '03', title: 'Actions', desc: '도구(검색 · 알림 · 내 정보). 오른쪽, 테두리 없는 아이콘 버튼' },
] as const;

export const GNB_LAYOUTS = [
  { name: '틀 1 · 상단 메뉴형', when: '메뉴 5개 이하', how: 'GNB 가운데에 메뉴. LNB 없음' },
  { name: '틀 2 · 왼쪽 메뉴형', when: '메뉴 6개 이상 · 묶음이 있을 때', how: 'GNB 에는 앱 이름과 도구만, 메뉴는 LNB' },
] as const;

export const GNB_SPEC = [
  { prop: 'height', value: '56px', desc: 'LNB 의 붙는 기준선과 같다' },
  { prop: 'brand', value: '16px · 700 · --color-label-normal', desc: '--typography-body1. brand 안에서 크기를 따로 주지 않아요' },
  { prop: 'padding', value: '0 24px · 좁은 화면 16px', desc: 'Container 좌우 여백과 같은 식' },
  { prop: 'background', value: '--color-background-base', desc: '하단 선 없음' },
  { prop: 'menu', value: '14px · 500 · 사이 20 + 좌우 10', desc: '--typography-body2' },
  { prop: 'menu (지금 화면 · 올렸을 때)', value: '--color-label-normal', desc: '' },
  { prop: 'menu (나머지)', value: '--color-label-alternative', desc: '밑줄 · 강조색 없이 밝기로만' },
  { prop: 'actions', value: 'IconButton 32 · 사이 8', desc: '' },
  { prop: 'mobile (960 이하)', value: '메뉴 숨김 · 로고 옆 햄버거(IconButton 32)', desc: 'LNB 가 있으면 LNB 서랍, 없으면 메뉴 시트' },
] as const;

export const GNB_GUIDELINES = [
  '앱 화면은 화면 틀로 잡고, 맨 위에 GNB 를 하나 둬요. 직접 그리지 않아요.',
  '메뉴가 5개 이하면 GNB 가운데에 둬요(화면 틀 1). 6개 이상이거나 묶음이 있으면 GNB 메뉴를 비우고 LNB 에 둬요(화면 틀 2).',
  '지금 화면은 진한 글자로만 구분해요. 밑줄 · 강조색을 쓰지 않아요.',
  '오른쪽 도구는 테두리 없는 아이콘 버튼으로 두고, 무엇을 하는지 이름을 붙여요. 주요 버튼은 두지 않아요.',
  '좁은 화면(960 이하)에서는 메뉴가 숨고 로고 옆 햄버거가 서랍을 열어요. 따로 만들지 않아요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const GNB_CODE_RULES = [
  'AppShell 의 gnb 에 Gnb 를 넣어요. 메뉴 5개 이하면 items 로 주고, 6개 이상이면 items 를 비우고 AppShell 에 lnb 를 줘요.',
  '지금 화면 메뉴는 items 의 active 로 표시해요.',
  '오른쪽 도구는 IconButton size={32} 에 aria-label 을 꼭 줘요.',
  '960 이하 햄버거 · 서랍은 AppShell 이 그려요. 따로 만들지 않아요.',
] as const;
