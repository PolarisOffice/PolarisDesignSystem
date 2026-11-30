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
    title: 'Outlined · Figma Secondary (폼 값 고르기)',
    desc: '폼·설정에서 몇 개 중 값 하나를 고를 때. 회색 트랙이 있어 흰 바탕에서도 한 묶음으로 보여요. FormField 안에서는 변형을 안 적어도 이 모양이에요.',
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

/**
 * 자리별로 쓸 것(2.1.0) — 폼 안 Pill 이 한 화면에 파란 면을 여럿 만든 사례(일정 만들기 폼 검토)에서 나왔다.
 * { place, use } 모양이라 pds.md 에 표로 실린다. "필터링은 Outlined" 처럼 쓰지 않는다 — 표·목록 위 필터는 Tabs 규칙이다.
 */
export const SEG_PLACES = [
  { place: '폼·설정에서 값 하나 고르기 (선택지 2~4개 · 짧은 이름 · 처음부터 골라져 있어도 되는 값)', use: 'Outlined (Figma Secondary)' },
  { place: '카드·갤러리에서 카테고리 고르기', use: 'Pill' },
  { place: '보기 전환', use: 'Filled' },
  { place: '탭 아래에서 한 번 더 나누기 (탭 안에 탭을 두지 않아요)', use: 'Outlined (체크 없는 선택 칩도 돼요)' },
  { place: '표·목록 위 상태 걸러 보기', use: 'Tabs + count (세그먼트 아님)' },
  { place: '폼에서 고르기 — 이름만으로 뜻이 안 통하거나, 아직 안 고른 상태가 필요하거나, 선택지가 5개 이상', use: 'RadioGroup' },
] as const;

/**
 * 폼에서 값 하나 고르기 — Segment 와 Radio 중 무엇을 쓰나(2.1.0). Radio 페이지도 같은 배열을 다시 내보낸다(단일 소스).
 * { title, desc } + 키에 VS_ 가 있어 pds.md 에 '다른 컴포넌트와 구분' 으로 실린다.
 */
export const SEG_VS_RADIO = [
  {
    title: 'Segment Control (Outlined)',
    desc: '선택지가 2~4개이고 이름이 짧아 보자마자 뜻이 통할 때(날짜 / 시간, 30분 / 1시간 / 2시간). 처음부터 하나가 골라져 있어도 되는 값이에요. 한 줄에 놓여 폼이 짧아져요.',
  },
  {
    title: 'Radio Group',
    desc: '선택지 이름만으로 뜻이 안 통해 문장으로 풀어 써야 할 때, 아직 고르지 않은 상태가 필요할 때(설문 · 꼭 직접 골라야 하는 필수 항목), 선택지가 5개 이상이거나 이름이 길 때, 되돌리기 어렵거나 결과가 큰 선택이라 읽고 골라야 할 때.',
  },
  {
    title: '헷갈리면',
    desc: '이름만 보고 바로 통하면 세그먼트, 설명을 붙여야 통하면 라디오예요. 예: "하나만 / 여러 개" 가 무엇을 하나만 고르는지 모호하면 라디오로 바꾸고 "참여자가 시간 하나만 골라요 / 참여자가 여러 개 골라요" 처럼 레이블을 문장으로 써요. 라디오 레이블은 길어도 돼요.',
  },
] as const;

/** 언제 Segment Control 이고 언제 Tabs 인가 — DO/DON'T 가 아니라 컴포넌트 선택 기준이다 */
export const SEG_VS_TABS = {
  do: [
    '카드·갤러리 위에서 카테고리 하나 고르기(Pill)',
    '폼·설정에서 값 하나 고르기(Outlined · Figma Secondary)',
    '탭 아래에서 한 번 더 나누기(Outlined) — 탭 안에 탭을 두지 않아요',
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
    '선택지 이름만으로 뜻이 안 통해 설명이 필요한 선택 — Radio 몫(레이블을 문장으로)',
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
  { prop: 'icon (선택)', state: '—', filled: 'LG 24px · MD · SM 16px', outlined: 'LG 24px · MD · SM 16px' },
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
  { name: 'Large', height: '48', usage: '옆에 48 버튼·입력칸이 있는 자리. 767px 이하에서는 크기를 안 적으면 저절로 Large 예요' },
  { name: 'Medium', height: '40', usage: '기본. 데스크톱 화면 위 보기 전환, 폼 · 검색 줄처럼 40 버튼·입력칸 옆' },
  { name: 'Small', height: '32', usage: '설정 행 오른쪽(List Row), 표 툴바, 카드 · 팝업 안처럼 32 컨트롤 옆' },
] as const;

/** Guidelines › Size 선택(2.0.0) — string[] 라 pds.md 에 가이드라인으로 실린다 */
export const SEG_SIZE_GUIDELINES = [
  '같은 줄에 놓인 버튼 · 입력칸 · 선택 목록과 같은 크기를 골라요. 높이가 48 · 40 · 32 로 같아요.',
  '데스크톱 화면은 Medium(40)이 기본이에요. 화면 위 보기 전환, 폼 · 검색 줄에 써요.',
  '설정 행 오른쪽, 표 툴바, 카드 · 팝업 안처럼 좁은 자리는 Small(32)을 써요.',
  '모바일(767px 이하)에서는 크기를 안 적으면 저절로 Large(48)가 돼요. 버튼 · 입력칸 · 선택 목록도 같이 48 이 되어 높이가 맞아요.',
  '데스크톱에서 옆에 48 컨트롤이 있을 때는 Large(48)를 직접 골라요.',
  '같은 화면의 세그먼트는 크기를 하나로 맞춰요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const SEG_CODE_RULES = [
  'FormField 안에서는 variant 를 안 적으면 outlined(Figma Secondary)예요. 폼 밖 기본은 pill 이에요. 폼 안 값 고르기에 pill 을 쓰지 않아요(강조색은 한 화면에 한 곳).',
  '폼 값 고르기에서 선택지 이름만으로 뜻이 안 통하거나, 고르지 않은 상태가 필요하거나, 선택지가 5개 이상이면 SegmentControl 대신 RadioGroup 을 써요(레이블은 문장으로 길게 써도 돼요).',
  'FormField 로 감싸면 제목이 이름(aria-labelledby)이 되고 helper · error · required 가 연결돼요. 폼 밖에서 혼자 쓸 때는 aria-label 로 이름을 줘요.',
  'size 를 안 적으면 md(40), 767px 이하에서는 lg(48)예요. size 는 lg(48) · md(40) · sm(32). 같은 줄의 Button size={48 · 40 · 32}, InputField · Select size="lg · md · sm" 과 같은 값을 줘요.',
  'List Row 의 trailing · 표 툴바 · 카드 안은 size="sm" 을 써요. 같은 화면의 세그먼트는 size 를 통일해요.',
  '표·행 목록 위에서 상태로 범위를 나누는 자리는 SegmentControl 이 아니라 Tabs variant="secondary" size="small" 에 count 를 써요.',
  '아이콘은 items[].icon 으로 항목마다 넣어요. 기본은 없고, filled · outlined 에서만 보여요(pill 은 count). 크기는 lg 24 · md · sm 16 으로 넘겨요. 체크를 넣을 때는 모든 항목에 같이 넣어요 — 골라진 칸은 색으로 구분돼요.',
  '항상 하나가 골라져 있어요. 처음 값(value · defaultValue)을 꼭 정하고, 항목에 없는 값이면 첫 항목이 골라진 모습이 돼요. 고르지 않은 상태가 필요하면 Radio 를 써요.',
] as const;

/** Anatomy — 2026-08-13 신설. 같은 페이지 Specification 값에서만 유도(창작 없음) */
export const SEG_ANATOMY = [
  { n: '01', title: 'Container', desc: 'Filled 는 흰 틀, Outlined 는 회색 트랙 안에 칸이 놓여요. Pill 은 틀 없이 항목만 놓여요.' },
  { n: '02', title: 'Segment Item', desc: '선택 단위. 선택되면 배경과 글자색이 바뀌어요.' },
  { n: '03', title: 'Count Badge', desc: 'Pill 전용. 항목 옆에 결과 수를 숫자로 보여 줘요' },
] as const;
