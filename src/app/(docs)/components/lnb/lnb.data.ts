/** LNB 스펙 — 정본: Figma Action → LNB(2.0.0 신설, 2026-10-27 시안 A·B·C 셋 다) */

export const LNB_ANATOMY = [
  { n: '01', title: 'Section label', desc: '묶음 이름(선택). 흐린 글자' },
  { n: '02', title: 'Item', desc: '메뉴 항목. 지금 화면은 회색 면에 조금 굵은 글자' },
  { n: '03', title: 'Icon', desc: '아이콘형의 아이콘' },
] as const;

export const LNB_TYPES = [
  { name: 'text', label: '글자형', width: '240', look: '글자만 · 구분선 없음(가이드 사이트)', use: '묶음이 많은 문서 · 설정형 앱' },
  { name: 'icon', label: '아이콘형', width: '240', look: '아이콘 + 글자 · 오른쪽 선', use: '메뉴를 아이콘으로 빨리 찾는 업무 앱' },
  { name: 'icon + collapsed', label: '접힌 아이콘형', width: '64', look: '아이콘만 · 올리면 이름 말풍선', use: '표 · 편집처럼 가로 폭이 아까운 화면. 접기 · 펼치기 버튼과 함께' },
] as const;

export const LNB_SPEC = [
  { prop: 'width', value: '240 · 접힘 64', desc: '글자형 · 아이콘형 같은 폭' },
  { prop: 'padding', value: '24px 16px · icon 24px 12px', desc: '' },
  { prop: 'section label', value: '12px · 500 · --color-label-assistive', desc: '묶음 사이 20' },
  { prop: 'item (text)', value: '13px · 높이 40 · 좌우 10 · 묶음 안 24 들여쓰기', desc: '--typography-body3' },
  { prop: 'item (icon)', value: '13px · 높이 40 · 아이콘 18 · 사이 10', desc: '--typography-body3' },
  { prop: 'item (지금 화면 · 올렸을 때)', value: '--color-fill-normal · --color-label-normal', desc: '지금 화면은 500' },
  { prop: 'border-radius', value: '8px', desc: '항목' },
  { prop: 'divider', value: 'icon · 접힘만 오른쪽 1px --color-line-neutral', desc: 'text 는 없음' },
  { prop: 'mobile (960 이하)', value: '숨김 · GNB 햄버거 서랍(320)', desc: '서랍 안에서는 접힘도 펼쳐 보인다' },
] as const;

export const LNB_GUIDELINES = [
  '메뉴가 6개 이상이거나 묶음이 있을 때 써요. 이때 GNB 에는 메뉴를 두지 않아요(화면 틀 2).',
  '묶음이 많은 문서 · 설정형은 글자형, 아이콘으로 빨리 찾는 업무 앱은 아이콘형, 표 · 편집처럼 폭이 아까운 화면은 접힌 아이콘형을 써요.',
  '지금 화면은 회색 면과 조금 굵은 글자로 구분하고 강조색을 쓰지 않아요.',
  '접는 메뉴는 사용자가 다시 펼칠 수 있게 접기 · 펼치기 버튼을 함께 둬요. 접힌 항목 이름은 말풍선으로 보여요.',
  '좁은 화면(960 이하)에서는 숨고 GNB 햄버거 서랍에서 펼쳐 보여요. 항목을 고르면 서랍이 닫혀요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const LNB_CODE_RULES = [
  'AppShell 의 lnb 에 Lnb 를 넣고, 그때 Gnb 에는 items 를 주지 않아요.',
  '글자형은 variant="text"(기본), 아이콘형은 variant="icon", 접힌 아이콘형은 variant="icon" 에 collapsed 를 줘요.',
  '지금 화면 항목은 active 로 표시해요.',
  'collapsed 를 쓰면 onCollapsedChange 를 함께 줘 펼칠 수 있게 해요. 접힌 항목 이름은 말풍선과 접근성 이름으로 나가요.',
] as const;
