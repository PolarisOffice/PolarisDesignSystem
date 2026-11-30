/** Input Field 스펙 — 원본 `docs/components/input.md` (원본 12페이지 중 가장 큰 609줄) */

export const INPUT_ANATOMY = [
  { n: '01', title: 'Container', desc: '테두리와 배경으로 입력 영역을 구분해요' },
  { n: '02', title: 'Title', desc: '입력 후에도 필드를 식별할 수 있게 해줘요' },
  { n: '03', title: 'Left Icon', desc: '입력 유형을 아이콘으로 직관적으로 전달해요' },
  { n: '04', title: 'Right Icon', desc: '비밀번호 표시/숨김 전환에만 사용해요' },
  { n: '05', title: 'Error Message', desc: '유효성 실패 시 원인을 텍스트로 안내해요' },
] as const;

/** Type·Case 프리뷰의 실물 구성 — Design 탭이 그대로 InputField props 로 렌더한다 */
export interface InputSample {
  label?: string;
  placeholder?: string;
  /** 견본 값 — Design 탭이 defaultValue 로 넘긴다(표시 전용) */
  value?: string;
  type?: 'password';
  error?: string;
  /** 패키지 UserIcon 을 leftIcon 으로 — 노드 생성은 Design 탭 몫(데이터는 직렬화 가능하게) */
  userIcon?: boolean;
}

/** `## Type` — 4가지 형태.
 *  sample 은 2026-08-28 디자인팀장 검토("여기도 프리뷰 필요") 반영분 — 값은 같은 페이지의
 *  Code 탭 예제·Anatomy 견본에서만 가져왔다(창작 없음). */
export const INPUT_TYPES: readonly { n: string; title: string; desc: string; sample: InputSample }[] = [
  {
    n: '01',
    title: 'Simple (Placeholder only)',
    desc: '검색창·인라인 필터처럼 레이블 자리가 없는 짧은 입력에 써요.',
    // Code 탭 Base(Simple) 그대로
    sample: { placeholder: 'placeholder' },
  },
  {
    n: '02',
    title: 'Labeled',
    desc: '입력 후에도 어떤 필드인지 알아야 할 때 써요. 제목이 위에 남아 맥락을 지켜요.',
    // 값이 있어야 title 고정(desc 의 핵심)이 보인다 — Code 탭 Error 예제의 값 재사용,
    // error 는 빼서 Done 배치만 남긴다. 빈 Labeled 는 Simple 과 픽셀이 같아 견본이 못 된다
    sample: { label: '이메일', value: 'polaris@' },
  },
  {
    n: '03',
    title: 'Visible 아이콘',
    desc: '비밀번호에만 써요. 눈 아이콘을 누르면 값이 보이고, 기본은 숨김이에요.',
    // Anatomy 견본 값 재사용(error 없이). 눈 아이콘은 type=password 의 기본 동작
    sample: { label: '비밀번호', type: 'password', value: 'pds1234' },
  },
  {
    n: '04',
    title: '사람 아이콘',
    desc: '이메일·아이디처럼 입력 유형을 아이콘으로 알릴 때 써요.',
    // Code 탭 Left Icon 예제 그대로
    sample: { label: '아이디', placeholder: '아이디 입력', userIcon: true },
  },
];

/** `## Case` — 상태별 맥락.
 *  sample 규칙은 INPUT_TYPES 와 같다. Active(01)는 focus 가 상호작용 전용이라 실물 그대로는
 *  못 만들고, Button State 그리드 선례(표시용 상태 고정)대로 **테두리만 Active 색으로 고정**한
 *  표시용 렌더를 쓴다(activeBorder — 배치는 값이 있으면 Focus 와 동일하다는 패키지 주석 근거).
 *  캐럿(커서)은 정적 재현이 불가능해 생략. 살아있는 Active 는 Code 탭에서 필드를 클릭해 본다. */
export const INPUT_CASES: readonly {
  n: string;
  title: string;
  desc: string;
  sample: InputSample | null;
  /** 표시용 Active 테두리 고정 (2026-08-28 피드백 — Case 01 프리뷰 누락 보완) */
  activeBorder?: boolean;
}[] = [
  {
    n: '01',
    title: 'Active',
    desc: '필드를 누른 상태예요. 테두리가 파랗게 바뀌고 커서가 떠요.',
    // Labeled(Type 02) 견본과 같은 값 — 값이 있어야 Focus 와 같은 배치가 된다
    sample: { label: '이메일', value: 'polaris@' },
    activeBorder: true,
  },
  {
    n: '02',
    title: 'Error',
    desc: '유효성 실패예요. 빨간 테두리만으론 부족하니 무엇이 틀렸는지 Error Message 로 알려요.',
    // Code 탭 Error 예제 그대로
    sample: { label: '이메일', value: 'polaris@', error: '이메일 형식이 올바르지 않습니다.' },
  },
  {
    n: '03',
    title: '입력 완료 후 포커스 아웃',
    desc: '포커스가 빠진 뒤 값이 남은 상태예요. 테두리는 기본색, 값은 유지돼요.',
    // Done 배치 = Type 02(Labeled)와 같은 상태라 같은 견본을 쓴다
    sample: { label: '이메일', value: 'polaris@' },
  },
];

export const INPUT_USAGE = {
  do: [
    '레이블은 입력 필드의 목적을 명확히 설명',
    '에러 발생 시 구체적인 원인을 Error Message로 안내',
    '비밀번호 필드에는 항상 Right Icon(눈 아이콘) 제공',
    '이메일/아이디 필드에는 Left Icon으로 입력 유형 표시',
  ],
  dont: [
    'Placeholder만으로 레이블 대체 금지 (입력 시 맥락 사라짐)',
    '에러 상태에서 에러 메시지 없이 빨간 테두리만 표시 금지',
    '불필요한 아이콘 중복 사용 금지',
    'Disabled 상태에서 에러 상태 혼용 금지',
    '날짜를 type="date" 입력칸으로 받지 않아요 — Date Picker 를 쓰고, 기간은 Date Picker 기간 모드 하나로 받아요',
  ],
} as const;

/** `### Size` — Select 와 같은 5단계(52/48/40/32/28)로, 같은 높이의 Button 과 한 줄에 선다.
 *  2.0.0: 48(lg) 신설, 52 는 xl 로 이름이 바뀌고 좌우 여백 20 → 16. xl 밖은 필드 안 제목을 그리지 않는다(문자열 label 은 aria-label 로) */
export const INPUT_SIZES = [
  { prop: 'height', xl: '52px', lg: '48px', md: '40px', sm: '32px', xs: '28px' },
  { prop: 'padding-x', xl: '16px', lg: '16px', md: '12px', sm: '10px', xs: '8px' },
  { prop: 'font-size', xl: '14px', lg: '14px', md: '14px', sm: '14px', xs: '13px' },
  { prop: 'border-radius', xl: '12px', lg: '12px', md: '8px', sm: '8px', xs: '6px' },
  { prop: 'left icon', xl: '16×16px', lg: '16×16px', md: '16×16px', sm: '16×16px', xs: '16×16px' },
  { prop: 'icon gap', xl: '4px', lg: '8px', md: '8px', sm: '6px', xs: '6px' },
  { prop: 'clear button', xl: '24×24px', lg: '24×24px', md: '24×24px', sm: '20×20px', xs: '20×20px' },
  { prop: 'title', xl: '있음', lg: '없음', md: '없음', sm: '없음', xs: '없음' },
] as const;

/** xl 기준 — 다른 크기의 값은 INPUT_SIZES */
export const INPUT_CONTAINER = [
  { prop: 'height', value: '52px', desc: 'simple · labeled 공통 (xl)' },
  { prop: 'border-radius', value: '12px', desc: 'xl 기준, 다른 크기는 위 Size 표. 높이로 정해서 같은 높이대 Button 과 같아요' },
  { prop: 'border-width', value: '1px', desc: '모든 상태 공통' },
  { prop: 'padding-x', value: '16px', desc: '아이콘 없을 때 (xl)' },
  { prop: 'padding-x (with left icon)', value: '36px', desc: '좌측 아이콘 존재 시 (xl, 16 + 아이콘 16 + 사이 4)' },
] as const;

export const INPUT_BORDER_STATES = [
  { state: 'Default', token: '--color-line-neutral', raw: '#e8ebed' },
  { state: 'Active', token: '--color-accent-normal', raw: '#1d7ff9' },
  { state: 'Error', token: '--color-state-error', raw: '#cb4b4b' },
  { state: 'Filled', token: '--color-line-neutral', raw: '#e8ebed' },
  { state: 'Disabled', token: '--label/disable', raw: 'opacity 35%' },
] as const;

export const INPUT_TYPOGRAPHY = [
  { el: 'Value', size: '14px (xs 13px)', weight: '400', color: '--color-label-normal (#26282b)' },
  { el: 'Placeholder', size: '14px (xs 13px)', weight: '400', color: '--color-label-assistive (#9ea4aa)' },
  { el: 'Title Label', size: '12px (lg 만)', weight: '400', color: '--color-label-assistive (#9ea4aa)' },
  { el: 'Error Message', size: '12px', weight: '400', color: '--color-state-error (#cb4b4b)' },
] as const;

export const INPUT_ICON = [
  { prop: 'size', value: '16×16px', desc: 'Left / Right 공통 (모든 크기)' },
  { prop: 'color', value: '--color-label-assistive (#9ea4aa)', desc: '기본 아이콘 색' },
  { prop: 'left icon position', value: '20px from edge', desc: 'lg 기준, 다른 크기는 위 Size 표' },
  { prop: 'right icon position', value: '20px from edge', desc: 'lg 기준, 다른 크기는 위 Size 표' },
  { prop: 'error icon size', value: '14×14px', desc: '에러 메시지 앞 아이콘 (글자 12px 와 한 줄)' },
  { prop: 'error message margin-top', value: '4px', desc: 'container 하단 간격' },
  { prop: 'count', value: '12px · --color-label-assistive', desc: 'showCount + maxLength — 칸 오른쪽, 지우기 버튼 앞' },
] as const;
