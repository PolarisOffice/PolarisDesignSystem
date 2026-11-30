/** List Row 스펙 — 정본: Figma Contents → List Row(2.0.0 신설, 검토 보드 결정 2026-10-27, 토스 ListRow 참고) */

export const LIST_ROW_ANATOMY = [
  { n: '01', title: 'Leading', desc: '왼쪽 아이콘(선택)' },
  { n: '02', title: 'Title', desc: '제목 한 줄' },
  { n: '03', title: 'Description', desc: '설명(선택). 제목보다 흐린 글자' },
  { n: '04', title: 'Trailing', desc: '오른쪽 하나. 이동 화살표 · 값 · 토글 · 버튼' },
] as const;

export const LIST_ROW_TRAILING = [
  { name: '이동 화살표', prop: 'chevron', use: '눌러서 다른 화면으로 가는 행. 행 전체가 눌려요' },
  { name: '값', prop: 'trailing="한국어"', use: '지금 설정된 값을 보여 줄 때' },
  { name: 'Toggle', prop: 'trailing={<Toggle />}', use: '그 자리에서 켜고 끄는 설정' },
  { name: 'Button', prop: 'trailing={<Button size={32} />}', use: '행마다 따로 하는 동작(변경 · 해제)' },
] as const;

export const LIST_ROW_SPEC = [
  { prop: 'min-height', value: '56px', desc: '설명이 있으면 72px 안팎' },
  { prop: 'padding', value: '12px 16px', desc: 'Card flush 안에서는 좌우 20 — 카드 제목과 같은 선에서 시작해요' },
  { prop: 'gap', value: '12px', desc: '아이콘 · 글자 · 오른쪽 사이' },
  { prop: 'title', value: '14px · 500 · --color-label-normal', desc: '--typography-body2' },
  { prop: 'description', value: '13px · --color-label-alternative', desc: '--typography-body3' },
  { prop: 'leading', value: '24px', desc: '' },
  { prop: 'hover (누를 수 있는 행)', value: '--color-interaction-hover', desc: '' },
] as const;

export const LIST_ROW_GUIDELINES = [
  '여러 행은 테두리가 있는 카드 안에 붙여 쌓아요. 행 사이 구분선은 두지 않아요.',
  '오른쪽 자리에는 하나만 둬요(이동 화살표 · 값 · 토글 · 선택 목록 · Segment Control · 버튼 중 하나).',
  '바꾸면 바로 적용되는 설정(테마·언어·알림)은 Form Field 대신 이 행으로 그려요. 저장 버튼은 두지 않아요.',
  '오른쪽에 두는 선택 목록·버튼·Segment Control 은 작은 크기를 써요. 선택 목록은 폭도 정해 줘요. 안 정하면 칸이 좁게 줄어요.',
  '다른 화면으로 가는 행은 이동 화살표를 켜고 행 전체를 눌리게 해요. 오른쪽에 토글·버튼이 있는 행은 행을 눌리게 하지 않아요.',
  '제목은 한 줄로 짧게, 설명은 필요할 때만 써요. 상태를 보여 줄 땐 오른쪽에 Status Badge 를 둬요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const LIST_ROW_CODE_RULES = [
  '여러 행은 카드(테두리 --color-line-neutral, 모서리 12) 안에 쌓아요.',
  '오른쪽 Select 는 size="sm" 에 width 로 폭을 줘요(예: 160). Button 은 size={32}, SegmentControl 은 size="sm" 이에요.',
  '다른 화면으로 가는 행은 chevron 을 켜고 행 전체에 onClick 이나 href 를 줘요. trailing 에 Toggle·Button 이 있는 행에는 주지 않아요.',
  '상태는 trailing 에 StatusBadge 로 둬요.',
] as const;
