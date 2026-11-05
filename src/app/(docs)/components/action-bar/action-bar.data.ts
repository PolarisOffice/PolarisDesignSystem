/** Action Bar 스펙 — 정본: Figma Action → Action Bar(2.0.0 신설, 검토 보드 결정 2026-10-27) */

export const ACTION_BAR_ANATOMY = [
  { n: '01', title: 'Container', desc: '위 구분선과 바탕' },
  { n: '02', title: 'Message', desc: '왼쪽 안내 문구(선택). 데스크톱에서만 보여요' },
  { n: '03', title: 'Buttons', desc: '보조 버튼 → 주 버튼 하나. 오른쪽 정렬' },
] as const;

export const ACTION_BAR_LAYOUTS = [
  { name: '데스크톱 (768 이상)', button: 'Button 40 · 오른쪽 정렬', padding: '16px 0', message: '보여요' },
  { name: '모바일 (768 미만)', button: 'Button 48 · 꽉 채움', padding: '12px 0', message: '숨겨요' },
] as const;

export const ACTION_BAR_SPEC = [
  { prop: 'padding', value: '위아래 16 · 모바일 12, 좌우 0', desc: '좌우는 Container 가 줘요. 버튼 끝이 본문 끝과 맞아요' },
  { prop: 'gap', value: '8px', desc: '버튼 사이 · 문구와 버튼 사이' },
  { prop: 'border-top', value: '1px · --color-line-neutral', desc: '' },
  { prop: 'background', value: '--color-background-base', desc: '' },
  { prop: 'button', value: '40 · 모바일 48', desc: 'Button 에 size 를 주지 않으면 맞춰져요' },
  { prop: 'message', value: '14px · --color-label-alternative', desc: '--typography-body2' },
  { prop: 'sticky', value: 'position: sticky · bottom: 0', desc: '긴 폼·설정 화면' },
] as const;

export const ACTION_BAR_GUIDELINES = [
  '폼·설정 화면의 저장·취소 버튼은 Action Bar 에 둬요. 화면마다 버튼 자리와 크기가 같아져요.',
  '주 버튼은 하나만, 맨 오른쪽에 둬요. 보조 버튼은 그 왼쪽에 둬요.',
  '버튼 크기는 Action Bar 가 정해요. 데스크톱 40, 모바일 48 이에요.',
  '긴 폼·설정 화면은 화면 아래에 붙여 두고, 팝업 안 짧은 폼은 폼 끝에 둬요.',
  '본문 끝에 둬요. 좌우 여백이 없어 버튼 오른쪽 끝이 입력칸·카드 오른쪽 끝과 맞아요. 옆 영역이 있으면 본문 칸 안에 둬요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const ACTION_BAR_CODE_RULES = [
  '보조 버튼은 variant="default", 주 버튼은 기본 variant 로 둬요.',
  'Button 에 size 를 주지 않아요. ActionBar 가 데스크톱 40 · 모바일 48 과 폭을 정해요(Button 에 size 가 있으면 그 값이 이겨요).',
  '긴 화면은 sticky 를 켜 화면 아래에 붙여요.',
  'Container 안 본문 끝에 둬요. Container 에 aside 가 있으면 본문(children) 안에 둬요.',
] as const;
