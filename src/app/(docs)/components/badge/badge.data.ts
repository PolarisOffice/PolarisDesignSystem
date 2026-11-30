/** Badge 스펙 — 정본: Figma Contents → badge(2.0.0 네모 라벨, 2.1.0 Tone · xs 추가 2026-11-10) */

export const BADGE_ANATOMY = [
  { n: '01', title: 'Container', desc: '모서리 6 네모. neutral 은 회색 면, 색이 있으면 같은 색 12% 바탕' },
  { n: '02', title: 'Label', desc: '짧은 글자. 색이 있으면 같은 색 글자' },
] as const;

export const BADGE_TONES = [
  { tone: 'neutral', label: '편집자', token: '--color-fill-normal · --color-label-neutral', use: '역할 · 분류 · 현재 버전처럼 강조하지 않는 라벨(기본)' },
  { tone: 'red', label: 'New', token: '--color-state-new', use: '새로 생긴 것' },
  { tone: 'blue', label: 'Update', token: '--color-state-info', use: '바뀐 것 · 안내' },
  { tone: 'green', label: '완료', token: '--color-state-success', use: '끝난 것 · 쓸 수 있는 것' },
  { tone: 'orange', label: '점검 중', token: '--color-state-warning', use: '주의 · 확인이 필요한 것' },
  { tone: 'purple', label: '베타', token: '--color-ai-normal', use: 'AI 기능 · 베타' },
] as const;

export const BADGE_SIZES = [
  { size: 'md', label: '편집자', desc: '높이 24 · 글자 13. 기본' },
  { size: 'sm', label: '편집자', desc: '높이 20 · 글자 12. 표 셀처럼 좁은 자리' },
  { size: 'xs', label: 'N', desc: '한 글자 네모 18. 다른 크기와 같은 옅은 색' },
] as const;

export const BADGE_SPEC = [
  { prop: 'height', value: 'md 24 · sm 20 · xs 18', desc: '' },
  { prop: 'padding', value: 'md 0 8px · sm 0 6px · xs 0', desc: 'xs 는 18×18 네모' },
  { prop: 'border-radius', value: '--radius-xs (6) · xs --radius-xxs (4)', desc: '누르는 칩(알약)과 모양으로 구분' },
  { prop: 'background', value: 'neutral --color-fill-normal · 그 밖 tone 색 12%', desc: '모든 크기 같음' },
  { prop: 'label', value: 'md 13 · sm · xs 12 · 500', desc: 'neutral --color-label-neutral · 그 밖 tone 색' },
] as const;

export const BADGE_GUIDELINES = [
  '읽기만 하는 라벨이에요. 누를 수 없어요. 눌러서 켜고 끄는 태그는 Chip 의 선택 칩을 써요.',
  '색은 뜻이 아니라 색만 정해요. 새로 생긴 것은 빨강, 바뀐 것은 파랑처럼 아래 표를 따르고, 같은 화면에서 같은 뜻에는 같은 색을 써요.',
  '글자는 짧게 써요(편집자 · New · 베타). 한 줄에 배지를 셋 넘게 늘어놓지 않아요.',
  '진행 상태(대기 · 완료 · 오류)는 점이 있는 Status Badge 를, 진하게 눈에 띄어야 하는 표시는 Pill Badge 를 써요.',
  '한 글자 네모(xs)는 제목이나 메뉴 옆의 아주 작은 표시에만 써요. 진하게 눈에 띄어야 하는 한 글자 · 숫자는 Pill Badge xs(동그라미)예요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙 */
export const BADGE_CODE_RULES = [
  '색은 tone 으로 줘요(neutral · red · blue · green · orange · purple). 기본은 neutral 이에요.',
  '크기는 size 로 줘요(md · sm · xs). xs 는 글자 하나만 넣어요.',
  '구 NewBadge 의 N 표시는 <PillBadge size="xs">N</PillBadge>(빨강 동그라미)로 바꿔요.',
  '눌러서 켜고 끄는 태그는 Chip type="select" 를 써요.',
] as const;
