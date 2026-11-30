/** Select 스펙 — 원본 `docs/components/select.md` */

export const SELECT_ANATOMY = [
  {
    n: '01',
    title: 'Container',
    desc: '트리거 영역. 상태에 따라 테두리 색이 바뀌어요',
  },
  {
    n: '02',
    title: 'Placeholder / Value',
    desc: '선택 전엔 Placeholder, 후엔 선택한 값',
  },
  { n: '03', title: 'Chevron Icon', desc: '닫히면 아래, 열리면 위' },
] as const;

/** 프리뷰 공용 견본 — Design 탭 Anatomy 견본과 같은 값(단일 소스, 창작 없음).
 *  value 'a'(문서)가 Filled·Size 프리뷰의 선택 표본 */
export const SELECT_SAMPLE = {
  placeholder: '옵션을 선택하세요',
  options: [
    { value: 'a', label: '문서' },
    { value: 'b', label: '스프레드시트' },
    { value: 'c', label: '프레젠테이션' },
  ],
} as const;

/** State 프리뷰의 실물 구성 — Design 탭이 그대로 Select props 로 렌더한다 */
export interface SelectStatePreview {
  value?: string;
  disabled?: boolean;
}

/** preview 는 2026-08-28 디자인팀장 검토("여기도 프리뷰 필요") 반영분.
 *  Open 만 null — open 은 패키지 내부 상태라(prop 미제공) 정적 렌더가 불가능하고,
 *  실물 아닌 재현은 두지 않는다. 열린 실물은 Code 탭에서 트리거를 눌러 본다. */
export const SELECT_STATES: readonly {
  state: string;
  border: string;
  token: string;
  desc: string;
  preview: SelectStatePreview | null;
}[] = [
  { state: 'Default', border: '#e8ebed', token: '--color-line-neutral', desc: '닫힘, 미선택', preview: {} },
  {
    state: 'Open',
    border: '#1d7ff9',
    token: '--color-accent-normal',
    desc: '메뉴가 열림, 화살표가 위로',
    preview: null,
  },
  { state: 'Filled', border: '#e8ebed', token: '--color-line-neutral', desc: '값 선택 완료, 닫힘', preview: { value: 'a' } },
  {
    state: 'Disabled',
    border: '#e8ebed',
    token: '--color-line-neutral',
    desc: '배경과 모서리는 그대로, 글자와 아이콘만 흐려져요',
    preview: { disabled: true },
  },
];

/** InputField 와 같은 5단계(52/48/40/32/28), 같은 높이의 Button 과 한 줄에 선다.
 *  2.0.0: 48(lg, 기본) 신설, 52 는 xl 로 이름이 바뀌고 왼쪽 여백 12 → 16 */
export const SELECT_SIZES = [
  { prop: 'height', xl: '52px', lg: '48px', md: '40px', sm: '32px', xs: '28px' },
  { prop: 'padding', xl: '0 8px 0 16px', lg: '0 8px 0 16px', md: '0 8px 0 12px', sm: '0 8px 0 10px', xs: '0 8px 0 8px' },
  { prop: 'font-size', xl: '14px', lg: '14px', md: '14px', sm: '14px', xs: '13px' },
  { prop: 'border-radius', xl: '12px', lg: '12px', md: '8px', sm: '8px', xs: '6px' },
  { prop: 'chevron', xl: '24×24px', lg: '20×20px', md: '16×16px', sm: '16×16px', xs: '14×14px' },
] as const;

export const SELECT_USAGE = {
  do: [
    '옵션 5개 이상일 때',
    '선택한 값은 입력칸에 표시',
    '메뉴는 Context & Menu Item 사용',
    '메뉴 너비는 입력칸과 같게',
  ],
  dont: [
    '옵션 2~4개(Segment Control 몫)',
    '메뉴 안에 복잡한 UI',
    '이유 안내 없는 Disabled',
  ],
} as const;

export const SELECT_TRIGGER_SPEC = [
  { prop: 'height (xl)', value: '52px', desc: '' },
  { prop: 'height (lg)', value: '48px', desc: '' },
  { prop: 'height (md)', value: '40px', desc: '기본' },
  { prop: 'height (sm)', value: '32px', desc: '' },
  { prop: 'height (xs)', value: '28px', desc: '' },
  { prop: 'padding (xl/lg)', value: '0 8px 0 16px', desc: 'left 16px / right 8px' },
  { prop: 'padding (md)', value: '0 8px 0 12px', desc: 'left 12px / right 8px' },
  { prop: 'padding (sm)', value: '0 8px 0 10px', desc: 'left 10px / right 8px' },
  { prop: 'padding (xs)', value: '0 8px 0 8px', desc: 'left 8px / right 8px' },
  { prop: 'border-radius (xl/lg)', value: '12px', desc: 'Button 48 · 54 와 같은 모서리' },
  { prop: 'border-radius (md/sm)', value: '8px', desc: 'Button 40 · 32 와 같은 모서리' },
  { prop: 'border-radius (xs)', value: '6px', desc: '' },
  { prop: 'border (default)', value: '1px solid --color-line-neutral (#e8ebed)', desc: '' },
  { prop: 'border (open)', value: '1px solid --color-accent-normal (#1d7ff9)', desc: '' },
  { prop: 'background', value: '--color-background-base (#ffffff)', desc: '' },
  { prop: 'placeholder color', value: '--color-label-assistive (#9ea4aa)', desc: '' },
  { prop: 'value color', value: '--color-label-normal (#26282b)', desc: '' },
  { prop: 'font-size (lg/md/sm)', value: '14px (font-size/sm)', desc: '' },
  { prop: 'font-size (xs)', value: '13px (font-size/xs)', desc: '' },
  { prop: 'chevron (lg)', value: '20×20px', desc: 'Open 시 위 방향 (xl 은 24)' },
  { prop: 'chevron (md)', value: '16×16px', desc: '' },
  { prop: 'chevron (sm)', value: '16×16px', desc: '' },
  { prop: 'chevron (xs)', value: '14×14px', desc: '' },
  { prop: 'disabled opacity (text/icon)', value: '40%', desc: '배경·border-radius는 Default와 동일' },
] as const;

export const SELECT_MENU_SPEC = [
  { prop: 'offset (trigger 기준)', value: '4px', desc: 'trigger 하단에서 4px 간격' },
  { prop: 'width', value: 'trigger 동일', desc: '' },
  { prop: 'border-radius', value: '8px', desc: '' },
  { prop: 'box-shadow', value: '0 2px 6px rgba(0,0,0,0.06)', desc: 'shadow/shadow-md' },
  { prop: '내부 아이템', value: '→ Context & Menu Item 스펙 참조', desc: '' },
] as const;
