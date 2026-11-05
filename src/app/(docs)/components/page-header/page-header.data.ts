/** Page Header 스펙 — 정본: Figma Contents → Page Header(2026-10-26 신설, 초안 3973:4376 승격, 토스 Top 참고) */

export const PAGE_HEADER_ANATOMY = [
  { n: '01', title: 'Title', desc: '화면 제목. 화면 제목이 구역 제목보다 커요' },
  { n: '02', title: 'Description', desc: '제목 아래 한 줄 설명(선택)' },
  { n: '03', title: 'Actions', desc: '오른쪽 버튼 자리(선택). 보조 → 주요 순서, 주요는 하나. 좁은 화면에서는 보조가 더보기(⋯)로 접혀요' },
] as const;

export const PAGE_HEADER_LEVELS = [
  { level: 'page', label: '화면 제목', title: '24px · 700 (heading2)', button: 'Button size 40', buttonName: '40', tag: 'h1', use: '화면 맨 위에 하나' },
  { level: 'section', label: '구역 제목', title: '20px · 700 (heading3)', button: 'Button size 32', buttonName: '32', tag: 'h2', use: '화면 안 구역 제목' },
] as const;

export const PAGE_HEADER_SPEC = [
  { prop: 'title ↔ description', value: '8px', desc: '--spacing-2xs' },
  { prop: 'text ↔ actions', value: '24px', desc: '--spacing-lg' },
  { prop: 'actions gap', value: '8px', desc: '--spacing-2xs' },
  { prop: 'actions 정렬', value: 'flex-end', desc: '글 묶음의 아래쪽에 맞춰요' },
  { prop: 'title color', value: '--color-label-normal', desc: '' },
  { prop: 'description', value: '14px · --color-label-alternative', desc: '--typography-body2' },
  { prop: '좁은 화면', value: '767px 이하', desc: '제목 줄 = 제목 + 주 버튼 + 더보기(⋯), 설명은 그 아래. 버튼 줄이 아래로 내려가지 않아요' },
  { prop: 'title ↔ actions (좁은 화면)', value: '12px', desc: '--spacing-xs' },
  { prop: '버튼 크기', value: 'page 40 · section 32', desc: '좁은 화면은 둘 다 32. PageHeader 가 정해요' },
  { prop: '더보기 메뉴', value: '폭 176px', desc: '더보기 버튼 바로 아래 오른쪽 끝에 맞춰 열려요' },
] as const;

export const PAGE_HEADER_GUIDELINES = [
  '화면 맨 위에 화면 제목을 하나 둬요. 제목·설명·버튼 자리가 화면마다 같아져요.',
  '주 버튼은 하나만 두고 오른쪽 끝에 놓아요. 보조 버튼은 그 왼쪽에 둬요.',
  '좁은 화면에서는 버튼 줄을 제목 아래로 내리지 않아요. 주 버튼만 제목 줄에 남기고, 보조 버튼은 더보기(⋯)로 접어요.',
  '설명은 한 줄로 짧게 써요. 길어지면 본문으로 내려요.',
  '화면 안에서 구역을 나눌 때는 구역 제목을 써요. 버튼은 작은 크기(32)로 둬요.',
  '좁은 화면에서는 버튼이 한 단 작아져요(32). 더보기와 같은 높이예요.',
  '아래 콘텐츠와의 간격은 Page Header 가 아니라 Layout 의 "블록 사이" 값을 따라요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const PAGE_HEADER_CODE_RULES = [
  '화면 맨 위는 level="page"(h1), 화면 안 구역은 level="section"(h2) 이에요. 제목 태그는 as 로 바꿀 수 있어요.',
  'actions 에는 주 버튼 하나를 줘요. 크기는 PageHeader 가 정하니 size 를 주지 않아요(page 40 · section 32, 767 이하는 32).',
  '보조 동작은 moreActions={[{ label, icon, onClick }]} 로 줘요. 넓은 화면은 default 버튼(actions 앞), 767 이하는 더보기(⋯) 메뉴 항목이 돼요.',
  '아래 콘텐츠와의 간격은 감싸는 Stack gap="lg" 로 정해요.',
] as const;
