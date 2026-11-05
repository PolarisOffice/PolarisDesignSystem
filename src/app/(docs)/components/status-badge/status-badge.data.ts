/** Status Badge 스펙 — 정본: Figma Contents → Status Badge(2.0.0 신설, 검토 보드 결정 2026-10-27) */

export const STATUS_BADGE_ANATOMY = [
  { n: '01', title: 'Container', desc: '회색 면, 둥근 끝' },
  { n: '02', title: 'Dot', desc: '상태색 점. 색만 상태마다 달라요' },
  { n: '03', title: 'Label', desc: '상태 이름' },
] as const;

export const STATUS_BADGE_TONES = [
  { tone: 'neutral', label: '대기', token: '--color-label-assistive', use: '대기·초안·시작 전' },
  { tone: 'info', label: '안내', token: '--color-state-info', use: '진행 중·안내' },
  { tone: 'success', label: '완료', token: '--color-state-success', use: '완료·성공·사용 중' },
  { tone: 'warning', label: '확인 필요', token: '--color-state-warning', use: '주의·검토 필요·곧 만료' },
  { tone: 'error', label: '오류', token: '--color-state-error', use: '실패·오류·중지' },
] as const;

export const STATUS_BADGE_SPEC = [
  { prop: 'height', value: '24px', desc: '' },
  { prop: 'padding', value: '0 10px 0 8px', desc: '점 쪽이 2px 좁아요' },
  { prop: 'gap', value: '6px', desc: '점 ↔ 글자' },
  { prop: 'border-radius', value: '99px', desc: '' },
  { prop: 'background', value: '--color-fill-neutral', desc: '모든 상태 같음' },
  { prop: 'label', value: '12px · 500 · --color-label-neutral', desc: '--typography-caption1' },
  { prop: 'dot', value: '6px · 상태색', desc: 'Tone 표' },
] as const;

export const STATUS_BADGE_GUIDELINES = [
  '상태를 보여 주기만 해요. 누를 수 없어요. 눌러서 켜고 끄는 태그는 Chip 의 선택 칩을 써요.',
  '글자를 상태색으로 칠하지 않아요. 흰 바탕 위 상태색 글자는 읽기 어려워요(대비 3.2~3.6). 색은 점 하나로만 보여 줘요.',
  '상태 이름은 짧게 써요(대기 · 진행 중 · 완료 · 오류). 같은 화면에서 같은 상태에는 같은 색을 써요.',
  '표에서는 상태 열에 두고, 목록(List Row)에서는 오른쪽에 둬요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const STATUS_BADGE_CODE_RULES = [
  '상태는 tone 으로 줘요(neutral · info · success · warning · error). 같은 상태에는 같은 tone 을 써요.',
  '눌러서 켜고 끄는 태그는 Chip type="select" 를 써요.',
  'List Row 에서는 trailing 에 둬요.',
] as const;
