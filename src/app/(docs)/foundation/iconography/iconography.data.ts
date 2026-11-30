/**
 * Iconography 표 — Figma 「Iconography B안」(Icon 페이지 3812:4102, 2026-11-19 개정).
 * 16 · 20 · 32 는 24 를 2/3 · 5/6 · 4/3 로 그대로 줄이거나 키운 값이고 Stroke 도 같은 비율이다.
 * 모든 값은 도형 경계(선의 중심) 기준이다.
 */

export interface SizeVariation {
  /** 아이콘 크기(px) */
  size: string;
  stroke: string;
  /** 사방 같은 안쪽 여백(px) */
  padding: string;
  liveArea: string;
  /** 터치 영역 48×48 을 채우는 바깥 여백(px, 사방 같음) */
  outerPadding: string;
}

export const SIZE_VARIATIONS: SizeVariation[] = [
  { size: '16', stroke: '1', padding: '1.33', liveArea: '13.33×13.33', outerPadding: '16' },
  { size: '20', stroke: '1.25', padding: '1.67', liveArea: '16.67×16.67', outerPadding: '14' },
  { size: '24', stroke: '1.5', padding: '2', liveArea: '20×20', outerPadding: '12' },
  { size: '32', stroke: '2', padding: '2.67', liveArea: '26.67×26.67', outerPadding: '8' },
];

/** Grid 키라인 범례 — 색은 그림(GRID_SVG)의 선 색과 짝 */
export const KEYLINE_LEGEND: { label: string; color: string; shape: 'square' | 'circle' }[] = [
  { label: 'Frame 24×24', color: '#1D7FF9', shape: 'square' },
  { label: 'Circle Ø20 (Live area)', color: 'var(--color-label-normal)', shape: 'circle' },
  { label: 'Square 18×18', color: '#BB1DF9', shape: 'square' },
  { label: 'Horizontal Rectangle 20×16', color: '#1D7FF9', shape: 'square' },
  { label: 'Vertical Rectangle 16×20', color: '#21F91D', shape: 'square' },
];

/** 이름 규칙 — 올바른 예 · 잘못된 예 · 규칙 */
export const NAMING_RULES: { good: string; bad: string; rule: string }[] = [
  { good: 'arrow-down', bad: 'Arrow-Down', rule: '대문자를 쓰지 않아요' },
  { good: 'send-fill', bad: 'send_fill', rule: '언더바(_) 대신 하이픈(-)을 써요' },
  { good: 'chevron-left-circle', bad: 'chevronLeftCircle', rule: '단어 사이는 하이픈으로 구분해요' },
];
