/** Segment Control 스펙 — 원본 `docs/components/segment-control.md` */

/** Case·Anatomy 프리뷰의 실물 구성 — Design 탭이 그대로 SegmentControl props 로 렌더한다 */
export interface SegCaseSampleItem {
  value: string;
  label: string;
  /** Pill 전용 개수 배지 */
  count?: number;
}

export interface SegCaseSample {
  variant: (typeof SEG_VARIANTS)[number];
  items: SegCaseSampleItem[];
  defaultValue: string;
}

/** Pill 견본 — Anatomy 도해(2026-08-19)와 Case 01 프리뷰가 공유한다(단일 소스).
 *  Count Badge 가 Pill 전용이라 세 파트가 전부 보이는 유일한 변형이다. */
export const SEG_PILL_SAMPLE_ITEMS: SegCaseSampleItem[] = [
  { value: 'all', label: '전체', count: 24 },
  { value: 'active', label: '진행 중', count: 8 },
  { value: 'done', label: '완료', count: 16 },
];

/** 원본 `## Case` 3가지 구성.
 *  sample 은 2026-08-28 프리뷰 반영분(toggle 패턴) — 값은 창작 없이 기존 견본에서만 가져왔다:
 *  01 = Anatomy 도해 견본 재사용, 02 = desc 의 "리스트/그리드/캘린더", 03 = Code 탭 Variant
 *  데모 견본(전체/최신/인기) 재사용. */
export const SEG_CASES: readonly { n: string; title: string; desc: string; sample: SegCaseSample }[] = [
  {
    n: '01',
    title: 'Pill (카테고리 고르기)',
    desc: '카드·갤러리를 둘러보며 카테고리 하나를 고를 때. 표·행 목록 위에서 상태로 범위를 나눌 때는 Tabs(숫자)를 써요.',
    sample: { variant: 'pill', items: SEG_PILL_SAMPLE_ITEMS, defaultValue: 'all' },
  },
  {
    n: '02',
    title: 'Filled (뷰 전환)',
    desc: '리스트/그리드/캘린더처럼 표시 방식을 전환하는 주요 컨트롤.',
    sample: {
      variant: 'filled',
      items: [
        { value: 'list', label: '리스트' },
        { value: 'grid', label: '그리드' },
        { value: 'calendar', label: '캘린더' },
      ],
      defaultValue: 'list',
    },
  },
  {
    n: '03',
    title: 'Outlined (서브 컨트롤)',
    desc: '설정 값처럼 몇 개 중 하나를 고르는 2차 컨트롤. 회색 트랙이 있어 흰 바탕에서도 한 묶음으로 보여요.',
    sample: {
      variant: 'outlined',
      items: [
        { value: 'all', label: '전체' },
        { value: 'new', label: '최신' },
        { value: 'hot', label: '인기' },
      ],
      defaultValue: 'all',
    },
  },
];

/** 언제 Segment Control 이고 언제 Tabs 인가 — DO/DON'T 가 아니라 컴포넌트 선택 기준이다 */
export const SEG_VS_TABS = {
  do: [
    '카드·갤러리 위에서 카테고리 하나 고르기(Pill)',
    '설정 값 하나 고르기(Outlined)',
    '리스트/그리드/캘린더 뷰 전환',
    '옵션 2~5개',
    '선택 결과가 같은 화면에 바로 반영될 때',
  ],
  dont: [
    '표·행 목록 위에서 상태로 범위 나누기(Tabs + 숫자 몫)',
    '페이지·섹션 이동(네비게이션 몫)',
    '선택마다 주소가 바뀌는 화면 이동',
    '옵션 6개 이상',
    '탭마다 전혀 다른 콘텐츠로 이동',
    '아직 고르지 않은 상태가 있어야 하는 질문(설문 · 필수 항목) — Radio 몫',
  ],
} as const;

export const SEG_CONTAINER = [
  { prop: 'height (LG)', filled: '48px (칸 40 + 여백 4×2)', pill: '48px (글자 16 · 숫자 13)' },
  { prop: 'height (MD · 기본)', filled: '40px (칸 32 + 여백 4×2)', pill: '40px (글자 16 · 숫자 13)' },
  { prop: 'height (SM)', filled: '32px (칸 24 + 여백 4×2)', pill: '32px (글자 14 · 숫자 12)' },
  { prop: 'border-radius', filled: 'LG 16px · MD 12px · SM 8px (선택 칸 모서리 + 여백 4)', pill: '— (틀 없음)' },
  { prop: 'padding (container)', filled: '4px', pill: '0' },
  { prop: 'gap', filled: '0', pill: '4px' },
  { prop: 'background', filled: 'Filled --color-background-base · Outlined --color-fill-normal', pill: 'transparent' },
] as const;

export const SEG_ITEM = [
  { prop: 'background', state: 'Selected', filled: '--color-accent-normal', outlined: '--color-background-base' },
  { prop: 'background', state: 'Enabled', filled: 'transparent', outlined: 'transparent' },
  { prop: 'color', state: 'Selected', filled: '--color-label-inverse', outlined: '--color-label-normal' },
  { prop: 'color', state: 'Enabled', filled: '--color-label-subtle', outlined: '--color-label-subtle' },
  { prop: 'box-shadow', state: 'Selected', filled: 'none', outlined: 'shadow-sm' },
  { prop: 'border-radius', state: 'Selected', filled: 'LG 12px · MD 8px · SM 4px', outlined: 'LG 12px · MD 8px · SM 4px' },
  { prop: 'font-size', state: '—', filled: 'LG 16px · MD 14px · SM 13px', outlined: 'LG 16px · MD 14px · SM 13px' },
] as const;

export const SEG_COUNT_BADGE = [
  { prop: 'background', selected: 'none (숫자만)', enabled: 'none (숫자만)' },
  { prop: 'color', selected: '--color-static-white', enabled: '--color-label-assistive' },
  { prop: 'font-size', selected: 'LG · MD 13px · SM 12px', enabled: 'LG · MD 13px · SM 12px' },
  { prop: 'font-weight', selected: '400', enabled: '400' },
  { prop: 'gap (글자 ↔ 숫자)', selected: '4px', enabled: '4px' },
] as const;

/**
 * ⚠️ tabs 페이지와 같은 문제 — `--color-label-subtle` 은 tokens.css 에 실존하지 않는다.
 * PDS 정리본이 `--color-label-alternative` 로 교정해 두었다.
 * 원본 표기는 유지하고 교정값을 함께 밝힌다.
 */
export const SEG_TOKEN_CORRECTIONS = [
  { wrong: '--color-label-subtle', right: '--color-label-alternative' },
] as const;

export const SEG_VARIANTS = ['pill', 'filled', 'outlined'] as const;

/** 크기별 쓰는 자리(2.0.0) — { name, usage } 라 pds.md 의 "변형별 용도" 로도 실린다 */
export const SEG_SIZES = [
  { name: 'Large', height: '48', usage: '옆에 48 버튼·입력칸이 있는 자리. 모바일에서 화면 폭을 채울 때' },
  { name: 'Medium', height: '40', usage: '기본. 데스크톱 화면 위 보기 전환, 폼 · 검색 줄처럼 40 버튼·입력칸 옆' },
  { name: 'Small', height: '32', usage: '설정 행 오른쪽(List Row), 표 툴바, 카드 · 팝업 안처럼 32 컨트롤 옆' },
] as const;

/** Guidelines › Size 선택(2.0.0) — string[] 라 pds.md 에 가이드라인으로 실린다 */
export const SEG_SIZE_GUIDELINES = [
  '같은 줄에 놓인 버튼 · 입력칸 · 선택 목록과 같은 크기를 골라요. 높이가 48 · 40 · 32 로 같아요.',
  '데스크톱 화면은 Medium(40)이 기본이에요. 화면 위 보기 전환, 폼 · 검색 줄에 써요.',
  '설정 행 오른쪽, 표 툴바, 카드 · 팝업 안처럼 좁은 자리는 Small(32)을 써요.',
  '모바일에서 화면 폭을 채워 둘 때나 옆에 48 컨트롤이 있을 때는 Large(48)를 써요.',
  '같은 화면의 세그먼트는 크기를 하나로 맞춰요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const SEG_CODE_RULES = [
  'size 는 lg(48) · md(40, 기본) · sm(32). 같은 줄의 Button size={48 · 40 · 32}, InputField · Select size="lg · md · sm" 과 같은 값을 줘요.',
  'List Row 의 trailing · 표 툴바 · 카드 안은 size="sm" 을 써요. 같은 화면의 세그먼트는 size 를 통일해요.',
  '표·행 목록 위에서 상태로 범위를 나누는 자리는 SegmentControl 이 아니라 Tabs variant="secondary" size="small" 에 count 를 써요.',
  '항상 하나가 골라져 있어요. 처음 값(value · defaultValue)을 꼭 정하고, 항목에 없는 값이면 첫 항목이 골라진 모습이 돼요. 고르지 않은 상태가 필요하면 Radio 를 써요.',
] as const;

/** Anatomy — 2026-08-13 신설. 같은 페이지 Specification 값에서만 유도(창작 없음) */
export const SEG_ANATOMY = [
  { n: '01', title: 'Container', desc: 'Filled 는 흰 틀, Outlined 는 회색 트랙 안에 칸이 놓여요. Pill 은 틀 없이 항목만 놓여요.' },
  { n: '02', title: 'Segment Item', desc: '선택 단위. 선택되면 배경과 글자색이 바뀌어요.' },
  { n: '03', title: 'Count Badge', desc: 'Pill 전용. 항목 옆에 결과 수를 숫자로 보여 줘요' },
] as const;
