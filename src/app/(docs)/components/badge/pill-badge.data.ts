/** Pill Badge 스펙 — 정본: Figma Contents → PillBadge(2.1.0, 구 NewBadge 를 넓힘 2026-11-10) */

export const PILL_BADGE_ANATOMY = [
  { n: '01', title: 'Container', desc: '완전히 둥근 알약. 면이 tone 색' },
  { n: '02', title: 'Label', desc: '짧은 흰 글자' },
] as const;

export const PILL_BADGE_TONES = [
  { tone: 'red', label: 'New', token: '--color-state-new', use: '새로 생긴 것(기본)' },
  { tone: 'blue', label: 'Update', token: '--color-state-info', use: '바뀐 것 · 안내' },
  { tone: 'green', label: '완료', token: '--color-state-success', use: '끝난 것' },
  { tone: 'orange', label: '점검', token: '--color-state-warning', use: '주의' },
  { tone: 'purple', label: 'AI', token: '--color-ai-normal', use: 'AI 기능 · 베타' },
  { tone: 'neutral', label: '종료', token: '--color-label-alternative', use: '끝났거나 지난 것' },
] as const;

export const PILL_BADGE_SIZES = [
  { size: 'lg', label: 'New', desc: '높이 29 · 글자 14 Bold. 카드 · 배너처럼 큰 자리' },
  { size: 'md', label: 'New', desc: '높이 24 · 글자 13. 기본' },
  { size: 'sm', label: 'New', desc: '높이 20 · 글자 12. 목록 · 표처럼 좁은 자리' },
  { size: 'xs', label: '3', desc: '18 동그라미. 한 글자 · 숫자(두 자리부터는 알약으로 늘어나요)' },
] as const;

export const PILL_BADGE_SPEC = [
  { prop: 'height', value: 'lg 29 · md 24 · sm 20 · xs 18', desc: '' },
  { prop: 'padding', value: 'lg 0 12px · md 0 8px · sm 0 7px · xs 0 4px', desc: 'xs 는 최소 폭 18' },
  { prop: 'border-radius', value: '--radius-full', desc: '' },
  { prop: 'background', value: 'tone 색', desc: 'Tone 표' },
  { prop: 'label', value: 'lg 14 · 700 / md 13 · sm · xs 12 · 500', desc: '--color-static-white' },
] as const;

export const PILL_BADGE_GUIDELINES = [
  '진하게 눈에 띄어야 하는 짧은 표시에만 써요. 읽기만 하는 라벨은 Badge 가 먼저예요.',
  '누를 수 없어요. 알약 모양이라 칩 · 버튼 바로 옆에 두면 누르는 것처럼 보이니 떨어뜨려 둬요.',
  '색은 Badge 와 같은 뜻을 따라요(새로 생김 빨강 · 바뀜 파랑 · 완료 초록 · 주의 주황 · AI 보라).',
  '한 화면에 여러 개를 늘어놓지 않아요. 눈에 띄는 표시는 하나일 때 효과가 있어요.',
] as const;

export const PILL_BADGE_CODE_RULES = [
  '글자는 children, 색은 tone(기본 red), 크기는 size(기본 md)로 줘요.',
  '구 NewBadge 는 그대로 동작하지만 새로 쓰지 않아요. <NewBadge size="md" /> → <PillBadge>New</PillBadge>, N 표시는 <PillBadge size="xs">N</PillBadge>.',
  'xs 는 숫자 표시에도 써요. 숫자가 길어지면 알약으로 늘어나요.',
] as const;
