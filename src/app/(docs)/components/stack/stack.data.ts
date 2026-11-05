/** Stack · Inline · Container — 코드 전용 레이아웃 부품(2026-10-26 신설). 값의 근거는 Foundation → Layout */

export const STACK_PARTS = [
  { title: 'Stack', desc: '세로로 쌓아요' },
  { title: 'Inline', desc: '가로로 놓고, 넘치면 다음 줄로 보내요' },
  { title: 'Container', desc: '페이지 폭을 정하고 가운데에 놓아요. 옆 영역을 두면 본문과 옆 영역 2열이 돼요' },
] as const;

/** gap 에 주는 이름 — spacing 토큰과 같다. 자주 쓰는 자리만 적었다(전체는 Spacing) */
export const STACK_GAPS = [
  { gap: '3xs', px: '4px', use: '라벨 ↔ 설명' },
  { gap: '2xs', px: '8px', use: '아이콘 ↔ 글자 · 버튼 사이' },
  { gap: 'sm', px: '16px', use: '폼 항목 사이' },
  { gap: 'lg', px: '24px', use: '카드 · 표 블록 사이' },
  { gap: '3xl', px: '48px', use: '페이지 큰 구역 사이' },
] as const;

export const STACK_GUIDELINES = [
  '간격은 정해 둔 간격 이름으로만 줘요. 그때그때 값을 정해 간격을 만들지 않아요.',
  '페이지는 Container 로 폭을 정하고, 안을 Stack 으로 쌓아요. 폭은 폼·문서는 좁게, 일반 화면은 보통, 표·대시보드는 넓게예요.',
  '본문 옆에 신청 요약·결재선·도움말이 붙으면 옆 영역을 둬요. 좁은 화면에서는 옆 영역이 본문 아래로 내려가요.',
  '버튼 줄은 가로로 붙여 놓고, 양 끝으로 벌릴 때만 사이를 띄워요.',
  '피그마에서는 오토 레이아웃이 같은 역할을 해요. 같은 간격 이름을 써요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const STACK_CODE_RULES = [
  'gap 은 spacing 토큰 이름으로만 줘요(Stack 기본 sm · Inline 기본 2xs). 임의 px 나 margin 으로 간격을 만들지 않아요.',
  'Container size 는 폼·문서 sm · 일반 md(기본) · 표·대시보드 lg 예요.',
  'aside 를 주면 본문은 sm 과 같은 칸, 옆은 320, 전체 최대 1064 예요. 좁은 화면에서는 옆이 본문 아래로 내려가요.',
  '버튼 줄은 Inline gap="2xs", 양 끝으로 벌릴 때는 justify="between".',
  '피그마 오토 레이아웃의 간격과 같은 spacing-* 이름이에요.',
] as const;
