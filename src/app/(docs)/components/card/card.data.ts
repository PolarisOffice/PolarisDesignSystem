/** Card 스펙 — 정본: Figma Contents → Card(2.0.0 신설, 작업중 페이지 'Card 시안 · 2026-10-29' 보드에서 결정) */

export const CARD_ANATOMY = [
  { n: '01', title: '미디어', desc: '사진이나 문서 미리보기(선택). 카드 맨 위에 여백 없이 꽉 채워요' },
  { n: '02', title: '제목', desc: '이 카드가 무엇인지 한 줄로. 길면 끝을 줄여요' },
  { n: '03', title: '배지', desc: '제목 옆에 하나(선택). 상태 배지 · 라벨 배지, 미리보기가 없는 카드의 New' },
  { n: '04', title: '설명', desc: '제목을 보충하는 한두 줄(선택). 만든 사람 · 날짜도 여기에' },
  { n: '05', title: '오른쪽 동작', desc: '더보기 또는 작은 버튼 하나(선택)' },
  { n: '06', title: '내용', desc: '목록 · 숫자 · 진행 막대 같은 다른 컴포넌트(선택)' },
  { n: '07', title: '바닥', desc: '위에 선 하나. 왼쪽 정보와 오른쪽 버튼 하나(선택)' },
  { n: '08', title: 'New (미디어)', desc: '미리보기가 있는 카드의 New. 미리보기 오른쪽 위에 띄워요' },
] as const;

export const CARD_STATES = [
  { name: '기본', look: '테두리 한 줄', use: '보기만 하는 카드는 이 모양 하나뿐이에요' },
  { name: '마우스를 올렸을 때', look: '선이 한 단계 진해지고 옅은 그림자', use: '누르거나 고를 수 있는 카드' },
  { name: '선택됨', look: '파란 선 한 줄과 체크', use: '고르는 카드. 키보드로 옮겨 왔을 때도 같은 파란 선이에요' },
  { name: '쓸 수 없음', look: '바탕은 회색, 내용은 흐리게', use: '지금은 고를 수 없는 카드' },
] as const;

export const CARD_SPEC = [
  { prop: 'border', value: '1px · --color-line-neutral', desc: '' },
  { prop: 'border-radius', value: '12px · --radius-md', desc: '' },
  { prop: 'padding', value: '20px', desc: '머리 · 내용 좌우. 머리와 내용 사이도 20' },
  { prop: 'title', value: '14px · 700 · --color-label-normal', desc: '--typography-body2, 한 줄 말줄임. 줄 높이 최소 24' },
  { prop: 'description', value: '13px · --color-label-alternative', desc: '--typography-body3, 제목 아래 4' },
  { prop: 'media', value: '높이 160 · --color-fill-normal', desc: 'mediaHeight 로 바꿔요' },
  { prop: 'footer', value: '12px 20px · 위 선 --color-line-neutral', desc: '13px · --color-label-assistive' },
  { prop: 'hover', value: '선 --color-line-normal · --shadow-sm', desc: '누르거나 고르는 카드만' },
  { prop: 'selected · focus', value: '선 --color-accent-normal 1px', desc: '키보드 포커스도 같은 선' },
  { prop: 'disabled', value: '바탕 --color-fill-neutral · 내용 opacity 0.45', desc: '' },
  { prop: 'New', value: 'PillBadge xs(18 동그라미) · --color-state-new', desc: '미디어 오른쪽 위 12 · 12, 미디어가 없으면 제목 옆 6' },
  { prop: '체크', value: '미디어: 21 · 왼쪽 위 12 · 12 / 없음: 16 · 오른쪽 위(제목 줄 끝)', desc: 'Checkbox md · sm 과 같은 모양' },
] as const;

/** Case — 자주 쓰는 다섯 가지. 미리보기는 card.design.tsx 가 실물 Card 로 그린다 */
export const CARD_CASES = [
  {
    n: '01',
    key: 'file',
    title: '파일 · 문서 카드',
    desc: '문서 · 이미지 · 템플릿처럼 생김새가 중요한 것을 보여 줄 때 써요. 미리보기, 제목(파일 이름), 만든 사람과 날짜, 더보기로 짜요. 새로 생긴 파일은 미리보기 오른쪽 위에 New 를 띄워요.',
  },
  {
    n: '02',
    key: 'stat',
    title: '숫자 타일',
    desc: '대시보드에서 숫자 하나를 크게 보여 줄 때 써요. 제목 없이 내용만 넣고, 무엇을 센 것인지(작게) → 숫자(크게) → 변화나 진행 막대 순서로 놓아요. 여러 개는 같은 높이로 나란히 둬요.',
  },
  {
    n: '03',
    key: 'list',
    title: '목록 카드',
    desc: '같은 종류의 항목 몇 개를 한 묶음으로 보여 줄 때 써요(결재 대기 · 최근 활동). 행은 좌우 여백 없이 꽉 채우고, 오른쪽 위에 전체 보기 버튼을 둬요. 다섯 줄이 넘으면 나머지는 전체 보기로 넘겨요.',
  },
  {
    n: '04',
    key: 'select',
    title: '고르는 카드',
    desc: '여러 선택지 중에서 고르게 할 때 써요(템플릿 · 요금제 · 파일 형식). 고른 카드에 파란 선과 체크가 붙어요. 카드 전체가 눌리므로 안에 다른 버튼을 두지 않아요.',
  },
  {
    n: '05',
    key: 'notice',
    title: '알림 · 공지 카드',
    desc: '읽고 넘어가는 정보와 할 일 하나를 함께 보여 줄 때 써요. 성격은 제목 옆 상태 배지로, 보낸 곳과 날짜 · 버튼은 바닥에 둬요.',
  },
] as const;

export const CARD_ANTI_CASES = [
  '한 줄짜리 항목을 늘어놓을 때는 행마다 카드를 만들지 말고 List Row 를 카드 하나에 쌓아요',
  '칸을 맞춰 여러 값을 비교할 때는 Table 을 써요',
  '화면 전체나 넓은 구역을 감싸는 상자로 쓰지 않아요. 페이지 바탕이 이미 면이에요',
  '눈길을 끄는 배너나 광고로 쓰지 않아요. 카드는 차분한 면이라 색 면이나 그라데이션으로 꾸미지 않아요',
] as const;

export const CARD_USAGE = {
  do: [
    '카드 하나에는 한 가지 주제만 담아요',
    '제목은 무엇인지 바로 알 수 있는 이름으로 한 줄에 써요',
    '같은 줄에 놓인 카드는 폭과 높이를 맞춰요',
    '새로 생긴 것은 New, 상태는 상태 배지 하나로 알려요',
    '목록은 좌우 여백 없이 꽉 채우고 행 글자를 제목과 맞춰요',
  ],
  dont: [
    '카드 안에 카드 넣기',
    '제목 옆에 배지를 여러 개 달기',
    '카드 전체가 눌리는데 안에 버튼까지 두기',
    '오른쪽 위에 더보기와 버튼을 함께 두기',
    '평소에 그림자를 주거나 색 면으로 강조하기',
  ],
} as const;

/** 배치 — 여러 카드를 화면에 놓는 법 */
export const CARD_LAYOUT = [
  '여러 장은 격자로 나란히 놓아요. 넓은 화면은 한 줄에 2~4장, 좁은 화면은 한 줄에 한 장씩 쌓아요.',
  '같은 줄의 카드는 내용 길이가 달라도 키를 맞춰요. 들쭉날쭉하면 화면이 어수선해 보여요.',
  '카드 사이 간격은 화면 안에서 하나로 통일해요. 카드 묶음과 다른 덩어리(제목 · 표) 사이는 그보다 넓게 띄워요.',
  '보기만 하는 카드와 누를 수 있는 카드를 한 줄에 섞지 않아요. 어느 것이 눌리는지 헷갈려요.',
] as const;

/** 글 쓰기 — 제목 · 설명 · 숫자 */
export const CARD_WRITING = [
  '제목은 명사로 짧게 써요(파일 이름, 결재 대기, 시스템 점검 안내). 문장으로 쓰지 않아요.',
  '설명에는 제목을 보충하는 사실만 써요. 누가 · 언제 · 몇 건처럼 짧은 정보는 가운뎃점으로 이어요(김하늘 · 10분 전).',
  '숫자 타일의 이름은 무엇을 센 것인지 써요(이번 달 만든 문서). 숫자에는 단위를 붙여요(7건, 68%).',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const CARD_CODE_RULES = [
  '제목 옆 배지는 badge 에 StatusBadge 나 Badge 하나를 넘겨요. New 는 isNew 를 켜요(미디어가 있으면 오른쪽 위, 없으면 제목 옆에 빨강 N 동그라미(PillBadge xs)가 붙어요).',
  'action 에는 IconButton size={28} 에 MoreIcon, 또는 Button size={24} 하나를 넘겨요.',
  '카드 전체가 눌리는 카드(onClick · href · selected)에는 action 과 footer 버튼을 두지 않아요. 버튼 안에 버튼이 생겨요.',
  '고르는 카드는 selected 와 onClick 을 함께 줘요. aria-pressed 가 붙고, 체크 자리는 media 유무로 정해져요.',
  '목록 · 표는 flush 로 꽉 채워요. 안의 ListRow 는 카드 제목과 같은 선(안쪽 20)에서 시작해요 — 여백을 따로 주지 않아요.',
  '숫자 타일처럼 title 을 주지 않으면 머리 영역 없이 내용만 그려요.',
  'footer 에는 왼쪽 정보 글자와 오른쪽 Button size={32} 하나를 넘겨요. 양끝으로 놓여요.',
  '여러 장은 CSS grid 로 나란히 놓고 gap 은 16(--spacing-sm)으로 맞춰요. 카드 묶음과 다른 블록 사이는 Stack gap="lg"(24)예요.',
  '같은 줄의 카드 키를 맞추려면 grid 의 기본 정렬(stretch)을 그대로 두면 돼요. 카드 루트가 늘어나고 footer 는 바닥에 붙어요.',
] as const;
