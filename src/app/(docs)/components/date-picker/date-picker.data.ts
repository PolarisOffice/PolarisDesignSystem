/** Date Picker 스펙 — 정본: Figma Action → Date Picker(2026-10-14).
 *  하루 칸 32 · 빠른 선택 104×32 · 패널 모서리 md · 그림자 md. 패키지 date-picker/index.tsx 의 값과 같다.
 *  입력칸은 Input Field 를 그대로 쓴다(크기 5단계·제목·오류 문구 동작이 같다). */

export const DATE_PICKER_MODES = [
  {
    mode: 'single',
    name: '날짜 하나',
    desc: '날짜 하나를 받아요. 달력만 떠요. 날짜를 누르면 바로 정해지고 달력이 닫혀요.',
  },
  {
    mode: 'range',
    name: '기간',
    desc: '시작일과 종료일을 받아요. 달력 왼쪽에 빠른 선택이 붙어요. 시작일과 종료일을 차례로 누르면 정해져요.',
  },
] as const;

export const DATE_PICKER_ANATOMY = [
  { n: '01', title: 'Field', desc: '날짜를 보여 주고 직접 칠 수 있는 입력칸. 앞에 달력 아이콘이 붙어요' },
  { n: '02', title: 'Presets (기간만)', desc: '오늘·지난 7일·지난 30일·이번 달을 한 번에 고르는 빠른 선택' },
  { n: '03', title: 'Month', desc: '보고 있는 달과 이전·다음 달로 넘기는 버튼. 제목을 누르면 월·연도로 바로 건너가요' },
  { n: '04', title: 'Day', desc: '하루 칸. 오늘은 파란 굵은 글자, 고른 날은 파란 면이에요' },
] as const;

/** Design 탭 Day 절 — 하루 칸이 갖는 모양 */
export const DATE_PICKER_DAY_STATES = [
  { name: '기본', desc: '고를 수 있는 날. 마우스를 올리면 옅은 회색 면이 깔려요' },
  { name: '오늘', desc: '파란 굵은 글자. 고르지 않아도 늘 표시돼요' },
  { name: '고른 날', desc: '파란 면에 흰 글자. 기간이면 시작일과 종료일이 이 모양이에요' },
  { name: '기간 사이', desc: '시작일과 종료일 사이를 연한 파란 띠로 이어요' },
  { name: '앞뒤 달', desc: '보고 있는 달 밖의 날은 흐린 글자예요. 누르면 그 달로 넘어가요' },
  { name: '비활성 (Disabled)', desc: '고를 수 없는 날. 흐린 글자이고, 마우스를 올려도 면이 깔리지 않고 눌리지 않아요. 월 · 연도 칸도 고를 날이 하루도 없으면 같은 모양이에요' },
] as const;

/** Design 탭 Month · Year 절 — 제목을 눌러 바뀌는 칸 */
export const DATE_PICKER_JUMP_LEVELS = [
  { name: '날짜', desc: '처음 열리면 보이는 달력. 제목(예: 2026년 12월)을 누르면 월 칸으로 바뀌어요. 화살표는 한 달씩 넘겨요' },
  { name: '월', desc: '그 해의 12개월을 3열 4줄로 보여 줘요. 달을 누르면 그 달 달력으로 돌아가요. 제목(2026년)을 한 번 더 누르면 연도 칸, 화살표는 한 해씩 넘겨요' },
  { name: '연도', desc: '12년을 3열 4줄로 보여 줘요. 해를 누르면 그 해의 월 칸으로 가요. 화살표는 12년씩 넘겨요' },
] as const;

export const DATE_PICKER_CASES = [
  {
    n: '01',
    id: 'range',
    title: '기간 고르기',
    desc: '조회·필터 화면에서 기간을 정할 때 써요. 빠른 선택으로 한 번에 고르거나, 시작일과 종료일을 차례로 눌러요.',
  },
  {
    n: '02',
    id: 'single',
    title: '날짜 하나 고르기',
    desc: '폼에서 날짜 하나를 받을 때 써요. 빠른 선택 없이 달력만 떠요.',
  },
  {
    n: '03',
    id: 'input',
    title: '직접 입력',
    desc: '날짜를 알고 있으면 입력칸에 바로 쳐요. 형식이 틀리면 칸 아래에 알려 줘요.',
  },
  {
    n: '04',
    id: 'limit',
    title: '고를 수 있는 날짜 정하기',
    desc: '지난 날을 고르면 안 되는 예약, 앞날을 고르면 안 되는 조회처럼 범위가 정해진 화면에 써요. 범위를 벗어난 날은 흐려지고, 직접 치면 칸 아래에 알려 줘요.',
  },
] as const;

export const DATE_PICKER_USAGE = {
  do: [
    '기간을 고르는 화면에는 자주 쓰는 기간을 빠른 선택으로 둬요',
    '입력칸에 날짜 형식을 미리 보여 줘요(YYYY.MM.DD)',
    '같은 화면에서는 입력칸 크기를 다른 입력과 맞춰요',
    '폼에서는 Form Field 로 감싸요. 제목은 Form Field 가 그리고, 칸은 폼 크기(40 · 모바일 48)로 칸 폭을 채워요',
    '일정 잡기처럼 앞으로의 기간을 고르는 화면은 빠른 선택을 앞으로 1주 · 2주처럼 바꿔요',
    '고를 수 있는 날이 정해져 있으면 칸 아래 도움말에 미리 적어요(예: 오늘부터 30일 안에서 골라 주세요)',
  ],
  dont: [
    '생년월일처럼 먼 날짜를 고르는 데 달력만 두지 않아요(직접 입력을 안내해요. 달력은 제목을 눌러 연도로 건너갈 수 있어요)',
    '시작일과 종료일을 날짜 선택기 두 개나 날짜 입력칸 두 개로 나누지 않아요(기간 모드 하나로)',
    '날짜를 일반 입력칸(브라우저 날짜 입력)으로 받지 않아요',
    '시간까지 고르는 데 쓰지 않아요',
  ],
} as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙. string[] 라 pds.md 가이드라인으로도 실린다 */
export const DATE_PICKER_CODE_RULES = [
  '날짜는 InputField type="date" 대신 DatePicker 를 써요. 기간은 시작일·종료일 칸 두 개가 아니라 mode="range" 하나로 받아요.',
  'FormField 로 감싸면 제목 · helper · error · required 가 연결돼요. 그때 DatePicker 에 label 을 주지 않아요 — label 은 FormField 밖 로그인형(xl 52) 화면용이에요.',
  'FormField 안에서는 size 를 안 적으면 데스크톱 md(40) · 767px 이하 lg(48)이고, 폭은 칸을 채워요(100%). 기간 칸은 두 칸 그리드의 한 칸처럼 폼 레이아웃으로 폭을 정해요.',
  '기본 빠른 선택(오늘 · 지난 7일 · 지난 30일 · 이번 달)은 지난 기간 조회용이에요. 앞으로의 기간을 고르는 화면은 presets 를 앞으로 1주 · 2주처럼 바꿔요.',
  '고를 수 있는 범위는 minDate · maxDate 로 정해요(그날 포함, 하나만 줘도 돼요). 범위를 조금이라도 벗어나는 빠른 선택은 눌리지 않으니 presets 도 범위에 맞춰요. 서버에서도 다시 확인해요.',
] as const;

/* ── Code 탭 Specification ─────────────────────────────── */

export const DATE_PICKER_SIZE_SPEC = [
  { prop: '입력칸', value: 'Input Field 와 같음 (xl 52 · lg 48 · md 40 · sm 32 · xs 28)' },
  { prop: '입력칸 너비 (기본)', value: '날짜 하나 200px · 기간 280px. Form Field 안에서는 100%(폼 레이아웃이 정한다)' },
  { prop: '입력칸 ↔ 패널', value: '4px' },
  { prop: '패널 border-radius', value: '12px (radius-md)' },
  { prop: '달력 padding', value: '16px' },
  { prop: '하루 칸', value: '32×32px · border-radius 8px' },
  { prop: '주 사이', value: '4px' },
  { prop: '요일 줄 높이', value: '24px' },
  { prop: '이전·다음 달 버튼', value: '28×28px (화살표 16)' },
  { prop: '제목 버튼', value: '높이 28px · padding 0 6px · 뒤에 아래 화살표 16 (연도 칸에서는 화살표 없이 눌리지 않음)' },
  { prop: '월 · 연도 칸', value: '3열 4줄 · gap 8px · 날짜 칸 자리와 같은 높이 · border-radius 8px' },
  { prop: '빠른 선택 한 줄', value: '104×32px · padding 0 10px' },
  { prop: '빠른 선택 칸 padding · gap', value: '8px · 2px' },
] as const;

export const DATE_PICKER_COLOR_SPEC = [
  { part: '패널', bg: '--color-layer-surface', text: '—', etc: '테두리 1px --color-line-neutral · 그림자 shadow-md' },
  { part: '하루 칸 · 기본', bg: '없음 (hover --color-interaction-hover)', text: '--color-label-normal · 13px / 400', etc: '—' },
  { part: '하루 칸 · 오늘', bg: '없음', text: '--color-accent-normal · 13px / 700', etc: '—' },
  { part: '하루 칸 · 고른 날 · 기간 양 끝', bg: '--color-accent-normal', text: '--color-static-white · 13px / 700', etc: '—' },
  { part: '하루 칸 · 기간 사이', bg: '#d9eaff (format word hover)', text: '--color-label-normal', etc: '양 끝 칸은 안쪽 절반에 같은 띠' },
  { part: '하루 칸 · 앞뒤 달', bg: '없음', text: '--color-label-assistive', etc: '—' },
  { part: '하루 칸 · 비활성', bg: '없음 (hover 도 없음)', text: '--color-label-assistive · 13px / 400', etc: '월 · 연도 칸 · 빠른 선택도 같음' },
  { part: '월 · 연도 칸', bg: '하루 칸과 같음 (고른 값 --color-accent-normal)', text: '하루 칸과 같음 (오늘이 든 칸 --color-accent-normal / 700)', etc: '—' },
  { part: '요일', bg: '없음', text: '--color-label-assistive · 12px / 400', etc: '—' },
  { part: '빠른 선택 · 선택됨', bg: '--color-fill-normal', text: '--color-label-normal · 13px / 700', etc: '그 밖은 --color-label-neutral / 400' },
] as const;
