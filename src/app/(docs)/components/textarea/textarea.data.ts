/** Textarea 스펙 — 정본: Figma Action → Textarea(2026-10-26 신설, 초안 3972:4224 승격) */

export const TEXTAREA_ANATOMY = [
  { n: '01', title: 'Container', desc: '테두리 상자. 내용이 길면 늘어나요' },
  { n: '02', title: 'Text', desc: '입력한 글' },
  { n: '03', title: 'Counter', desc: '글자 수(지금/최대). 글자 수 제한을 둘 때만 보여요' },
] as const;

export const TEXTAREA_STATES = [
  { title: '기본', desc: '옅은 회색 테두리' },
  { title: '입력 중', desc: '누르면 테두리가 강조색으로 바뀌어요' },
  { title: '오류', desc: '테두리만 오류색으로 바뀌어요. 문구는 Form Field 가 보여 줘요' },
  { title: '비활성', desc: '면이 회색으로 바뀌고 입력한 글자 · 안내 문구 · 글자 수가 흐려져요' },
] as const;

export const TEXTAREA_SPEC = [
  { prop: 'min-height', value: '128px', desc: '내용이 길면 늘어나요(최대 높이 없음)' },
  { prop: 'padding', value: '12px 16px', desc: '--spacing-xs · --spacing-sm' },
  { prop: 'border-radius', value: '8px', desc: '--radius-sm (InputField 와 같음)' },
  { prop: 'border', value: '1px solid --color-line-neutral', desc: '포커스 --color-accent-normal · 오류 --color-state-error' },
  { prop: 'background (disabled)', value: '--color-fill-neutral', desc: '' },
  { prop: 'text (disabled)', value: 'opacity 0.4', desc: '입력한 글자 · 안내 문구 · 글자 수에 함께 적용' },
  { prop: 'font', value: '14px / 1.5', desc: '--typography-body2' },
  { prop: 'counter', value: '12px · --color-label-assistive', desc: '오른쪽 아래' },
] as const;

export const TEXTAREA_GUIDELINES = [
  '두 줄 넘게 쓸 수 있는 입력에 써요. 한 줄로 끝나는 값은 Input Field 를 써요.',
  '폼에서는 Form Field 안에 넣어 제목·도움말·오류 문구를 함께 보여 줘요.',
  '글자 수 제한이 있으면 남은 양을 함께 보여 줘요.',
  '오류 문구는 Form Field 가 보여 줘요. 입력칸은 테두리만 바뀌어요.',
  '안내 문구를 제목 대신 쓰지 않아요. 입력을 시작하면 사라져요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const TEXTAREA_CODE_RULES = [
  '글자 수는 maxLength 와 showCount 를 함께 줘야 보여요.',
  '오류 문구는 FormField 의 error 로 줘요. Textarea 에는 invalid 만 들어가고(FormField 가 넣어 줘요) 테두리만 바뀌어요.',
  'placeholder 를 제목 대신 쓰지 않아요. 제목은 FormField 의 label 로 줘요.',
] as const;
