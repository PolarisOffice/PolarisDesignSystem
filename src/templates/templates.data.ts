/**
 * 화면 템플릿 목록 — Templates 탭(목록 · 상세 · 미리보기 화면)이 함께 읽는 단일 소스.
 *
 * 원칙(2026-10-29): 틀은 컴포넌트(AppShell · Gnb · Lnb · PageHeader · Container), 채우는 건 템플릿.
 * 템플릿 코드는 `src/templates/{slug}.tsx` 한 파일이고, 미리보기와 Code 탭이 같은 파일을 쓴다 —
 * 컴포넌트가 바뀌면 미리보기가 먼저 깨져서 템플릿이 조용히 낡지 않는다.
 *
 * Design 탭에 실리는 글(when · structure · dont · small)은 사람이 읽는 말로만 쓴다(px · 토큰 · prop 이름 없음).
 * 컴포넌트 이름과 값은 code 쪽(spec · notes)에 둔다.
 */

export interface TemplateState {
  value: string;
  label: string;
}

export interface TemplateMeta {
  slug: string;
  name: string;
  /** 목록 카드 한 줄 */
  desc: string;
  /** 상세 페이지 도입 */
  lead: string;
  /** 화면 틀 — 1 상단 메뉴형 · 2 왼쪽 메뉴형 */
  frame: 1 | 2;
  /** 언제 써요 */
  when: string;
  /** 이럴 땐 다른 템플릿 — [slug, 이유] */
  notFor: [string, string][];
  /** 화면 구조 — 위에서 아래 순서 */
  structure: { title: string; desc: string }[];
  /** 쓰는 컴포넌트 — 문서 페이지 slug (없는 부품은 링크 없이) */
  components: { name: string; slug?: string }[];
  /** 미리보기 상태 전환 — 템플릿 컴포넌트의 state 값 */
  states?: TemplateState[];
  do: string[];
  dont: string[];
  /** 좁은 화면에서 바뀌는 것 */
  small: string[];
  /** Code 탭 — 자리별 값 */
  spec: { area: string; value: string }[];
  /** Code 탭 — 구현 메모 */
  notes: string[];
}

export const TEMPLATES: TemplateMeta[] = [
  {
    slug: 'list',
    name: '목록 · 표',
    desc: '상태 탭과 검색 줄이 붙은 표 화면',
    lead: '같은 종류가 여러 건 쌓이는 화면이에요. 상태로 범위를 나누고, 검색해서 좁힌 뒤 골라서 처리해요.',
    frame: 2,
    when: '구성원 · 신청 내역 · 문서처럼 같은 종류가 여러 건 있고, 상태별로 나눠 보거나 여러 건을 한꺼번에 처리할 때 써요.',
    notFor: [['detail', '한 건을 자세히 보고 처리할 때는 상세'], ['settings', '켜고 끄는 항목 몇 개를 바꾸는 화면은 설정']],
    structure: [
      { title: '화면 제목', desc: '무엇의 목록인지와 한 줄 설명. 오른쪽에 주요 버튼 하나(초대 · 추가)와 보조 버튼' },
      { title: '상태 범위 탭', desc: '전체 · 활성 · 대기처럼 상태로 나누고 옆에 건수를 붙여요' },
      { title: '검색 · 필터 줄', desc: '왼쪽에 검색과 자주 쓰는 필터, 오른쪽 끝에 나머지 필터. 여러 건을 고르면 이 줄이 일괄 처리 줄로 바뀌어요' },
      { title: '표', desc: '이름 칸에 설명을 함께 두고, 상태는 상태 배지로 보여 줘요' },
      { title: '페이지 이동', desc: '표 바로 아래. 건수가 한 페이지를 넘을 때만' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'LNB', slug: 'lnb' }, { name: 'Page Header', slug: 'page-header' },
      { name: 'Tabs', slug: 'tabs' }, { name: 'Table', slug: 'table' }, { name: 'Input Field', slug: 'input' }, { name: 'Select', slug: 'select' },
      { name: 'Status Badge', slug: 'status-badge' }, { name: 'Button', slug: 'button' },
    ],
    states: [
      { value: 'ready', label: '데이터' },
      { value: 'empty', label: '빈 상태' },
      { value: 'loading', label: '불러오는 중' },
      { value: 'error', label: '오류' },
    ],
    do: [
      '빈 상태 · 불러오는 중 · 오류 화면을 함께 만들어요',
      '처음 비어 있을 때와 검색 결과가 없을 때 문구를 다르게 써요',
      '상태는 글자색이 아니라 상태 배지로 보여 줘요',
    ],
    dont: [
      '상태 범위를 세그먼트 컨트롤로 만들지 않아요',
      '주요 버튼을 표 위 줄에 또 두지 않아요(화면 제목 오른쪽 하나)',
      '필터를 네 개 넘게 줄에 늘어놓지 않아요(필터 버튼으로 모아요)',
    ],
    small: ['왼쪽 메뉴는 숨고 맨 위 햄버거로 열어요', '표는 가로로 밀어서 봐요. 이름 칸은 왼쪽에 고정할 수 있어요'],
    spec: [
      { area: '본문 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '제목 ↔ 표 묶음', value: 'Stack gap="lg" (24)' },
      { area: '탭 ↔ 툴바', value: 'Stack gap="sm" (16)' },
      { area: '툴바 · 표 · 페이지 이동', value: 'Stack gap="xs" (12)' },
      { area: '툴바 컨트롤', value: 'InputField · Select size="sm" · Button size={32} (32 한 줄)' },
      { area: '이름 ↔ 이메일', value: 'Stack gap="3xs" (4)' },
    ],
    notes: [
      'state prop(ready · empty · loading · error)은 미리보기 전환용이에요. 실제 앱에서는 요청 상태로 바꿔요: 불러오는 중이면 Table loading, 실패하면 emptyState 에 오류 TableEmpty',
      '처음부터 비었을 때(구성원 초대 버튼)와 검색 결과가 없을 때(검색어를 바꿔 보세요)의 TableEmpty 를 나눠 둬요',
      'selectedKeys · onSelectedKeysChange 를 주면 선택 열이 붙고, TableToolbar selection 이 일괄 처리 줄로 바뀌어요',
      '정렬 · 필터 · 검색 계산은 앱이 해요. Table 은 받은 rows 를 그리기만 해요',
    ],
  },
  {
    slug: 'form',
    name: '입력 폼',
    desc: '칸을 채워 한 번에 보내는 신청 · 등록 화면',
    lead: '여러 칸을 채운 뒤 한 번에 보내는 화면이에요. 옆에는 지금까지 고른 내용을 요약해 보여 줘요.',
    frame: 1,
    when: '신청서 · 등록 · 프로필 수정처럼 여러 칸을 채우고 저장 버튼으로 한꺼번에 보낼 때 써요.',
    notFor: [['settings', '바꾸면 바로 적용되는 항목이면 설정'], ['detail', '보내고 난 한 건을 보여 줄 때는 상세']],
    structure: [
      { title: '화면 제목', desc: '무엇을 신청하는지와 처리 과정을 한 줄로' },
      { title: '제목 옆 보조 동작', desc: '삭제 · 불러오기처럼 가끔 쓰는 동작. 넓은 화면은 버튼, 좁은 화면은 ⋯ 메뉴' },
      { title: '구역', desc: '칸이 많으면 대여 정보 · 연락처처럼 구역 제목으로 나눠요' },
      { title: '입력 항목', desc: '제목 · 입력칸 · 도움말이 한 묶음. 꼭 채울 칸은 표시하고, 오류는 칸 아래 문구로' },
      { title: '첨부', desc: '파일은 FileUpload 입력칸형으로 받아요. 형식 · 크기 안내는 도움말, 고른 파일은 아래 목록' },
      { title: '옆 요약', desc: '고른 내용이 바로바로 채워지는 요약. 넓은 화면에서만 옆에 서요' },
      { title: '버튼 줄', desc: '맨 아래 취소 · 보내기. 화면이 길면 아래에 붙어 따라와요' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'Page Header', slug: 'page-header' }, { name: 'Form Field', slug: 'form-field' },
      { name: 'Select', slug: 'select' }, { name: 'Date Picker', slug: 'date-picker' }, { name: 'Segment Control', slug: 'segment-control' }, { name: 'Radio', slug: 'radio' },
      { name: 'Input Field', slug: 'input' }, { name: 'Textarea', slug: 'textarea' }, { name: 'Checkbox', slug: 'checkbox' }, { name: 'Card', slug: 'card' },
      { name: 'Action Bar', slug: 'action-bar' }, { name: 'List Row', slug: 'list-row' }, { name: 'Popup', slug: 'popup' },
    ],
    states: [
      { value: 'ready', label: '입력 전' },
      { value: 'error', label: '오류' },
    ],
    do: [
      '꼭 채울 칸만 필수로 표시해요',
      '오류는 그 칸 아래에 무엇을 고치면 되는지로 써요',
      '고르는 값이 두세 개고 이름이 짧으면 펼쳐 두고(Segment Control Outlined), 설명이 필요하면 라디오로, 많으면 목록에서 고르게 해요',
      '날짜는 Date Picker 로 받고, 기간은 시작일 ~ 종료일을 칸 하나(기간 모드)로 받아요',
      '켜고 끄기는 Checkbox 로 받아요. Toggle 은 누르는 순간 적용되는 설정 화면 몫이에요',
      '파일 첨부는 브라우저 기본 파일 입력칸 대신 FileUpload 를 써요. 맞지 않는 파일은 목록에 이유와 함께 남겨요',
      '삭제처럼 되돌릴 수 없는 동작은 제목 옆 보조 동작에 두고, 누르면 확인 팝업을 띄워요',
    ],
    dont: [
      '"(선택)" 표시를 쓰지 않아요. 꼭 채울 칸만 표시해요',
      '짧은 값(초 · 개수 · 기간)이라도 칸 폭을 줄이지 않아요',
      '폼 중간이나 버튼 줄 바로 위에 삭제 구역을 두지 않아요',
      '버튼 줄 왼쪽 안내 자리에 버튼을 두지 않아요(좁은 화면에서 숨겨져요)',
      '버튼 줄을 위아래에 두 번 두지 않아요',
      '요약에 입력칸을 또 두지 않아요(보여 주기만)',
      '시작일과 종료일을 날짜 입력칸 두 개로 나누지 않아요',
      '폼 안 값 고르기에 파란 알약(Pill) 세그먼트를 쓰지 않아요',
      '옆에 둘 내용이 없는데 빈 옆 영역을 만들지 않아요',
    ],
    small: ['옆 요약이 본문 아래로 내려가요', '버튼 줄이 화면 폭을 꽉 채워요', '제목 옆 보조 동작은 ⋯ 메뉴로 접혀요'],
    spec: [
      { area: '본문 폭', value: 'Container aside (본문 + 옆 320, 최대 1064)' },
      { area: '큰 구역 사이', value: 'Stack gap="3xl" (48)' },
      { area: '구역 제목 ↔ 항목', value: 'Stack gap="lg" (24)' },
      { area: '항목 사이', value: 'Stack gap="sm" (16)' },
      { area: '입력칸 크기', value: '기본 40. 칸 폭은 width="100%" · fullWidth' },
      { area: '버튼 줄', value: 'ActionBar sticky — 데스크톱 오른쪽 정렬 40, 모바일 꽉 채움 48' },
    ],
    notes: [
      'state="error" 는 미리보기 전환용이에요. 실제 앱에서는 보내기를 누를 때 검사해서 FormField error 에 문구를 넣어요',
      'FormField 가 입력칸에 id · aria-describedby · 오류 상태를 넣어 줘요. 입력칸에 error 를 따로 주지 않아요',
      '날짜는 InputField type="date" 대신 DatePicker, 기간은 DatePicker mode="range" 하나예요. FormField 안에서는 label 을 주지 않고, 칸을 채우니 폭은 폼 레이아웃이 정해요',
      'FormField 안의 SegmentControl · RadioGroup 은 제목 · 도움말 · 필수 연결을 받아요. SegmentControl 은 variant 를 안 적으면 outlined 예요',
      '요약은 Card title="신청 요약" flush 안에 ListRow 를 쌓고, 값은 trailing 에 둬요. 옆 칸 제목은 본문 구역 제목(20)보다 한 단 낮은 Card 제목(14)이에요',
      'moreActions 는 제목 옆 보조 동작이에요. 삭제는 onClick 에서 확인 Popup 을 열고, 버튼 줄의 actionMessage 에는 문구만 넣어요',
      'Checkbox 의 description 은 레이블 아래 한 줄 설명이에요. 설명까지 눌리고 들여쓰기는 컴포넌트가 맞춰요',
      '첨부는 FormField 안에 FileUpload 를 넣고 files · onSelect · onRemove 로 목록을 들고 있어요',
    ],
  },
  {
    slug: 'detail',
    name: '상세',
    desc: '한 건을 자세히 보고 처리하는 화면',
    lead: '신청 · 문서 · 주문 한 건을 자세히 보고, 승인이나 반려처럼 처리하는 화면이에요. 옆에는 결재선과 이력을 둬요.',
    frame: 2,
    when: '목록에서 한 건을 눌러 들어온 화면이에요. 내용을 확인하고 그 자리에서 처리할 때 써요.',
    notFor: [['form', '내용을 고치는 화면은 입력 폼'], ['list', '여러 건을 한눈에 볼 때는 목록 · 표']],
    structure: [
      { title: '화면 제목', desc: '건 이름, 그 아래 상태 배지와 누가 언제. 오른쪽에 처리 버튼(주요 하나 + 보조)' },
      { title: '내용 묶음', desc: '항목 이름과 값을 한 줄씩. 묶음마다 구역 제목' },
      { title: '긴 글', desc: '사유 · 메모처럼 긴 글은 따로 한 묶음' },
      { title: '옆 결재선 · 이력', desc: '누가 어디까지 처리했는지와 지난 기록. 넓은 화면에서만 옆에 서요' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'LNB', slug: 'lnb' }, { name: 'Page Header', slug: 'page-header' },
      { name: 'List Row', slug: 'list-row' }, { name: 'Status Badge', slug: 'status-badge' }, { name: 'Button', slug: 'button' },
    ],
    do: ['처리 버튼은 화면 제목 오른쪽에 모아요', '지금 상태를 제목 바로 아래에 보여 줘요', '값이 길면 줄을 바꿔 다 보여 줘요'],
    dont: ['처리 버튼을 화면 아래에 또 두지 않아요', '상태를 글자색으로만 보여 주지 않아요', '내용 묶음 안에 입력칸을 섞지 않아요(고치기는 입력 폼)'],
    small: ['옆 결재선 · 이력이 본문 아래로 내려가요', '왼쪽 메뉴는 숨고 맨 위 햄버거로 열어요'],
    spec: [
      { area: '본문 폭', value: 'Container aside (본문 + 옆 320)' },
      { area: '큰 구역 사이', value: 'Stack gap="3xl" (48)' },
      { area: '구역 제목 ↔ 카드', value: 'Stack gap="xs" (12)' },
      { area: '상태 ↔ 신청 정보', value: 'Inline gap="2xs" (8)' },
      { area: '카드', value: 'ListRow 를 테두리 카드(line-neutral · radius-md) 안에, 행 사이 선 없음' },
      { area: '옆 결재선 · 이력', value: 'Card title flush + ListRow(카드가 시작선을 20 에 맞춤), 카드 사이 Stack gap="lg" (24). 제목은 Card 제목(14)' },
    ],
    notes: [
      'PageHeader description 에 StatusBadge 와 글을 Inline 으로 함께 넣어요',
      '구역 제목은 PageHeader level="section" — 문서 구조상 as="h2"',
      '값 줄은 ListRow title + trailing, 긴 글은 ListRow description',
    ],
  },
  {
    slug: 'settings',
    name: '설정',
    desc: '바꾸면 바로 적용되는 설정 화면',
    lead: '켜고 끄거나 하나를 고르면 바로 적용되는 설정 화면이에요. 저장 버튼을 두지 않아요.',
    frame: 1,
    when: '알림 · 테마 · 언어처럼 바꾸는 즉시 적용되는 항목을 모을 때 써요.',
    notFor: [['form', '여러 칸을 채워 한 번에 보내야 하면 입력 폼']],
    structure: [
      { title: '화면 제목', desc: '설정과 "바꾸면 바로 적용돼요" 한 줄' },
      { title: '구역', desc: '알림 · 화면 · 계정처럼 주제별로 나누고 구역마다 제목' },
      { title: '설정 행', desc: '왼쪽에 이름과 설명, 오른쪽에 켜고 끄기 · 고르기. 다른 화면으로 가는 행은 화살표' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'Page Header', slug: 'page-header' }, { name: 'List Row', slug: 'list-row' },
      { name: 'Toggle', slug: 'toggle' }, { name: 'Segment Control', slug: 'segment-control' }, { name: 'Select', slug: 'select' },
    ],
    do: ['행마다 무엇이 바뀌는지 설명을 짧게 붙여요', '고를 값이 두세 개면 펼쳐 두고, 많으면 목록에서 고르게 해요', '오른쪽 컨트롤 크기를 행끼리 맞춰요'],
    dont: ['저장 버튼을 두지 않아요', '설정 행을 입력 폼처럼 제목 · 칸 묶음으로 그리지 않아요', '한 행에 컨트롤을 두 개 넣지 않아요'],
    small: ['행 오른쪽 컨트롤이 길면 설명 아래로 내려가요'],
    spec: [
      { area: '본문 폭', value: 'Container size="sm" (최대 720)' },
      { area: '큰 구역 사이', value: 'Stack gap="3xl" (48)' },
      { area: '구역 제목 ↔ 카드', value: 'Stack gap="xs" (12)' },
      { area: '행 오른쪽 컨트롤', value: 'SegmentControl · Select size="sm" (32)' },
    ],
    notes: [
      'ListRow trailing 에 Toggle · SegmentControl(outlined) · Select 를 둬요. 바뀌면 바로 저장 요청을 보내요',
      '다른 화면으로 가는 행은 chevron + href',
      'Toggle 에는 행 제목과 같은 aria-label 을 줘요',
    ],
  },
  {
    slug: 'library',
    name: '문서 보관함',
    desc: '종류 탭과 파일 카드가 깔린 보관함 화면',
    lead: '같은 종류의 파일이 쌓이는 화면이에요. 종류로 나누고 미리보기를 보며 골라요. 새로 만들 때는 메뉴에서 어떤 문서인지 골라요.',
    frame: 2,
    when: '문서 · 사진 · 디자인 파일처럼 생김새를 보고 고르는 것이 쌓일 때 써요.',
    notFor: [['list', '상태 · 담당자 · 날짜처럼 칸을 견줘 봐야 하면 목록 · 표'], ['dashboard', '여러 가지를 한눈에 모아 보는 첫 화면은 대시보드']],
    structure: [
      { title: '화면 제목', desc: '무엇의 보관함인지와 한 줄 설명. 오른쪽에 올리기와 새 문서. 새 문서는 메뉴에서 만들 문서를 골라요' },
      { title: '종류 탭', desc: '전체 · 문서 · 시트처럼 종류로 나누고 옆에 건수를 붙여요' },
      { title: '검색 · 정렬 줄', desc: '왼쪽에 이름 검색, 오른쪽 끝에 정렬' },
      { title: '파일 카드', desc: '미리보기 · 이름 · 만든 사람과 때. 새로 들어온 파일은 New, 오른쪽 위 더보기에서 열기 · 공유 · 삭제' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'LNB', slug: 'lnb' }, { name: 'Page Header', slug: 'page-header' },
      { name: 'Tabs', slug: 'tabs' }, { name: 'Input Field', slug: 'input' }, { name: 'Select', slug: 'select' }, { name: 'Card', slug: 'card' },
      { name: 'Context Menu', slug: 'context-menu' }, { name: 'Button', slug: 'button' },
    ],
    states: [
      { value: 'ready', label: '데이터' },
      { value: 'empty', label: '빈 상태' },
      { value: 'loading', label: '불러오는 중' },
    ],
    do: [
      '처음 비어 있을 때와 검색 결과가 없을 때 문구를 다르게 써요',
      '더보기 메뉴는 자주 쓰는 순서로 두고, 삭제는 맨 아래에 선으로 나눠요',
      '무엇을 고르는지 설명이 필요한 메뉴(새 문서)에만 설명 항목을 써요',
    ],
    dont: [
      '카드마다 버튼을 여러 개 늘어놓지 않아요(더보기 하나로 모아요)',
      '카드 크기를 파일마다 다르게 하지 않아요',
      '종류 탭을 세그먼트 컨트롤로 만들지 않아요',
    ],
    small: ['왼쪽 메뉴는 숨고 맨 위 햄버거로 열어요', '카드 열이 화면 폭에 맞춰 줄어요'],
    spec: [
      { area: '본문 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '제목 · 탭 묶음 · 카드', value: 'Stack gap="lg" (24)' },
      { area: '탭 ↔ 검색 줄', value: 'Stack gap="sm" (16)' },
      { area: '카드 목록', value: 'grid repeat(auto-fill, minmax(240px, 1fr)), 사이 16' },
      { area: '검색 · 정렬', value: 'InputField · Select size="sm" (32), 검색 폭 280' },
      { area: '새 문서 메뉴', value: 'Menu 폭 320, MenuItem icon + description' },
      { area: '더보기 메뉴', value: 'Menu 폭 176, MenuItem icon, 삭제 앞 MenuDivider' },
    ],
    notes: [
      'state prop(ready · empty · loading)은 미리보기 전환용이에요. 실제 앱에서는 요청 상태로 바꿔요',
      '메뉴를 여는 부품이 아직 PDS 에 없어서 템플릿 안 MenuButton 이 버튼 자리에 Menu 를 띄워요. Card 는 모서리 밖을 잘라서 메뉴를 body 로 꺼내요(createPortal)',
      'Card media 에는 실제 썸네일 이미지를 넣어요. 템플릿의 Thumb 는 자리 견본이에요',
      '미디어가 있는 카드의 isNew 는 미리보기 오른쪽 위에 떠요',
    ],
  },
  {
    slug: 'dashboard',
    name: '대시보드',
    desc: '숫자 · 목록 · 파일 카드를 모은 첫 화면',
    lead: '들어오자마자 보는 첫 화면이에요. 숫자로 지금 상태를, 목록으로 처리할 일을, 파일 카드로 최근 문서를 보여 줘요.',
    frame: 2,
    when: '서비스의 홈처럼 여러 화면의 요약을 한곳에 모아, 어디로 갈지 고르게 할 때 써요.',
    notFor: [['list', '한 종류를 끝까지 훑고 처리해야 하면 목록 · 표'], ['library', '파일을 보며 고르는 게 전부면 문서 보관함']],
    structure: [
      { title: '화면 제목', desc: '홈과 한 줄 설명. 오른쪽에 가장 자주 하는 일 하나(새 문서)' },
      { title: '숫자 카드', desc: '지금 상태를 숫자 하나로. 라벨 · 숫자 · 한 줄 보조(지난달보다 · 진행 막대)' },
      { title: '처리할 일', desc: '결재 대기처럼 눌러서 들어가는 목록 카드, 옆에 공지와 할 일' },
      { title: '최근 문서', desc: '구역 제목과 전체 보기, 아래에 파일 카드 한 줄' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'LNB', slug: 'lnb' }, { name: 'Page Header', slug: 'page-header' },
      { name: 'Card', slug: 'card' }, { name: 'List Row', slug: 'list-row' }, { name: 'Status Badge', slug: 'status-badge' },
      { name: 'Checkbox', slug: 'checkbox' }, { name: 'Progress Bar', slug: 'loading' }, { name: 'Context Menu', slug: 'context-menu' }, { name: 'Button', slug: 'button' },
    ],
    do: [
      '카드마다 다른 화면으로 가는 길(전체 보기 · 행 화살표)을 둬요',
      '숫자 카드는 숫자 하나와 한 줄 보조만 둬요',
      '자주 하는 일 하나만 화면 제목 오른쪽에 둬요',
    ],
    dont: [
      '카드 안에 표를 통째로 넣지 않아요(목록 몇 줄과 전체 보기)',
      '숫자 카드를 다섯 개 넘게 늘어놓지 않아요',
      '카드마다 색을 다르게 칠해 구분하지 않아요',
    ],
    small: ['숫자 셋은 한 카드 안에 3칸으로 나란히 둬요', '공지는 한 줄로 줄이고, 누르면 자세히 봐요', '최근 문서는 가로로 넘겨 봐요', '왼쪽 메뉴는 숨고 맨 위 햄버거로 열어요'],
    spec: [
      { area: '본문 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '카드 줄 사이', value: 'Stack gap="lg" (24)' },
      { area: '카드 사이', value: 'grid auto-fit, 사이 16 (숫자 220 · 목록 360 · 파일 240 이상)' },
      { area: '숫자', value: '28 · Bold, 라벨 · 보조는 13 label-alternative' },
      { area: '목록 카드', value: 'Card flush + ListRow (카드가 시작선을 20 에 맞춤)' },
      { area: '구역 제목', value: 'PageHeader level="section" as="h2" + Button default 32' },
    ],
    notes: [
      '숫자 카드는 Card 에 title 을 주지 않아 머리 없이 내용만 그려요',
      '목록 카드는 flush 로 좌우 여백을 없애고, ListRow 글자를 제목과 같은 줄(20)에 맞춰요',
      '공지의 상태는 Card badge 에 StatusBadge 로, 작성자와 버튼은 footer 에 둬요',
      '파일 카드 더보기와 새 문서 메뉴는 문서 보관함과 같은 MenuButton 을 써요',
      '767 이하에서는 useNarrow 로 배치만 바꿔요: 숫자 요약 한 카드(3칸) · 공지 한 줄 링크 · 최근 문서 가로 스크롤(카드 200, scroll-snap, 본문 여백까지 넘침)',
    ],
  },
  {
    slug: 'result',
    name: '완료 · 오류',
    desc: '신청 완료 · 권한 없음 · 페이지 없음 · 점검 중 화면',
    lead: '무엇이 일어났는지와 다음에 할 일을 화면 가운데 한 줄로 알려 주는 화면이에요. 네 가지 모두 같은 순서로 그려요.',
    frame: 1,
    when: '신청 · 저장처럼 일을 마친 뒤, 또는 권한이 없거나 페이지가 없거나 점검 중이라 화면을 보여 줄 수 없을 때 써요.',
    notFor: [['detail', '마친 일을 자세히 보여 주고 처리까지 이어지면 상세'], ['list', '목록이 비어 있을 때는 목록 안의 빈 상태']],
    structure: [
      { title: '아이콘', desc: '마친 일은 초록, 그 밖은 회색. 오류도 빨갛게 칠하지 않아요' },
      { title: '제목 · 설명', desc: '제목은 무엇이 일어났는지, 설명은 이유와 다음에 할 일' },
      { title: '요약', desc: '마친 일에만. 신청 번호처럼 나중에 찾을 때 필요한 값' },
      { title: '버튼', desc: '다음에 갈 곳 하나를 주 버튼으로, 돌아갈 곳은 보조 버튼으로' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'List Row', slug: 'list-row' }, { name: 'Button', slug: 'button' },
    ],
    states: [
      { value: 'done', label: '신청 완료' },
      { value: 'forbidden', label: '권한 없음' },
      { value: 'notfound', label: '페이지 없음' },
      { value: 'maintenance', label: '점검 중' },
    ],
    do: [
      '제목은 무슨 일인지 한 문장으로, 설명에는 이유와 다음에 할 일을 써요',
      '언제 다시 쓸 수 있는지처럼 기다려야 하는 시간을 적어요',
      '오류 코드는 설명 끝에 작게, 사람이 읽는 문장을 먼저 둬요',
    ],
    dont: [
      '오류 화면을 빨간색이나 큰 경고 그림으로 채우지 않아요',
      '버튼을 세 개 넘게 두지 않아요',
      '모달로 띄우지 않아요(화면 한 장으로)',
    ],
    small: ['버튼이 넘치면 아래 줄로 내려가요', '내용 폭이 화면 폭에 맞춰 줄어요'],
    spec: [
      { area: '내용 폭', value: '최대 480, GNB 아래 남은 높이의 가운데' },
      { area: '아이콘', value: '64 원 · 아이콘 32. 완료 state-success 14% 면 + state-success, 그 밖 fill-normal + label-neutral' },
      { area: '아이콘 ↔ 글', value: 'Stack gap="md" (20)' },
      { area: '제목 ↔ 설명', value: 'Stack gap="2xs" (8). 제목 Heading2 24 · Bold, 설명 14 label-alternative' },
      { area: '덩어리 사이', value: 'Stack gap="xl" (32)' },
      { area: '요약', value: 'ListRow title + trailing 을 테두리 상자(line-neutral · radius-md) 안에' },
    ],
    notes: [
      'state prop 은 미리보기 전환용이에요. 실제 앱에서는 완료 페이지 · not-found · 권한 검사 · 점검 응답이 각자 이 화면을 그려요',
      'Next 앱이면 not-found.tsx 에 페이지 없음, 권한 검사에서 권한 없음을 돌려줘요',
      '아이콘은 패키지에 없는 모양이라 템플릿 안에서 그려요',
    ],
  },
  {
    slug: 'landing',
    name: '랜딩',
    desc: '서비스를 소개하고 시작하게 하는 첫 페이지',
    lead: '앱 밖의 첫 페이지예요. 무엇을 해 주는 서비스인지 한 번 훑고 바로 시작하게 해요.',
    frame: 1,
    when: '새 사내 서비스를 알리거나, 처음 온 사람에게 무엇을 할 수 있는지 보여 줄 때 써요.',
    notFor: [['dashboard', '이미 쓰는 사람의 첫 화면은 대시보드']],
    structure: [
      { title: '첫 화면', desc: '한 줄 제목, 두 줄 설명, 시작 버튼과 보조 버튼, 아래에 서비스 화면' },
      { title: '기능', desc: '해 주는 일 세 가지. 아이콘 · 짧은 제목 · 한 줄 설명' },
      { title: '쓰는 법', desc: '처음부터 끝까지 세 단계. 옅은 회색 띠 위에' },
      { title: '자주 묻는 질문', desc: '질문과 답을 두 열로 펼쳐 둬요' },
      { title: '마지막 행동', desc: '다 읽은 사람에게 시작 버튼을 한 번 더' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'Button', slug: 'button' }, { name: 'Status Badge', slug: 'status-badge' },
    ],
    do: [
      '바탕은 단색 두 가지(흰 바탕 · 옅은 회색 띠)로만 구역을 나눠요',
      '강조색은 시작 버튼에만 써요',
      '서비스 화면은 실제 화면 캡처를 넣어요',
    ],
    dont: [
      '그라데이션 · 색 그림자 · 반짝이는 배경을 쓰지 않아요',
      '기능을 여섯 개 넘게 늘어놓지 않아요',
      '첫 화면에 버튼을 세 개 넘게 두지 않아요',
    ],
    small: ['제목 크기가 한 단 작아져요', '기능 · 단계 · 질문이 한 열로 쌓여요', '위쪽 메뉴는 맨 위 햄버거로 열어요'],
    spec: [
      { area: '본문 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '구역 위아래', value: '96 (마지막 행동 띠 80). Spacing 토큰에 아직 없는 값이에요' },
      { area: '구역 제목 ↔ 내용', value: 'Stack gap="3xl" (48)' },
      { area: '첫 화면 제목', value: 'Display 40 · Bold (모바일 32), 설명 18 label-alternative 최대 560' },
      { area: '구역 제목', value: 'Title 32 · Bold (모바일 28), 마지막 행동은 Heading1 28' },
      { area: '기능 · 단계 · 질문', value: 'grid auto-fit (240 · 240 · 320 이상), 사이 32' },
      { area: '버튼', value: 'Button size={48}, 주 버튼 하나 + default 하나' },
    ],
    notes: [
      'GNB 메뉴는 이 페이지 안 구역(#features · #steps · #faq)으로 가는 링크예요',
      '첫 화면의 서비스 화면 자리(ProductShot)는 자리 견본이에요. 실제 화면 캡처 <img> 로 바꿔요',
      '자주 묻는 질문은 dl · dt · dd 로 펼쳐 둬요. 접는 부품(아코디언)은 아직 없어요',
    ],
  },
  {
    slug: 'board',
    name: '게시판',
    desc: '공지 · 글 목록과 글 읽기 화면',
    lead: '공지 · 소식처럼 글이 쌓이는 화면이에요. 목록에서 골라 읽고, 댓글을 남겨요.',
    frame: 2,
    when: '공지사항 · 사내 소식 · 자유 게시판처럼 제목으로 고르고 본문을 읽는 글이 쌓일 때 써요.',
    notFor: [['list', '상태를 바꾸거나 여러 건을 한꺼번에 처리하면 목록 · 표'], ['form', '글쓰기 화면은 입력 폼']],
    structure: [
      { title: '글 목록', desc: '화면 제목과 글쓰기, 분류 탭과 검색, 필독 글이 맨 위에 오는 글 줄. 줄마다 쓴 사람 · 날짜 · 조회 · 댓글 수' },
      { title: '글 머리', desc: '목록으로 돌아가기, 제목, 그 아래 필독 · 분류 · 쓴 사람 · 날짜' },
      { title: '본문', desc: '읽는 글은 한 단 크게, 줄 간격을 넓게. 요약 값과 첨부 파일은 테두리 상자에' },
      { title: '댓글', desc: '댓글 수, 댓글 줄, 맨 아래 댓글 쓰기' },
      { title: '이전 · 다음 글', desc: '목록으로 돌아가지 않고 넘겨 읽게' },
    ],
    components: [
      { name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }, { name: 'LNB', slug: 'lnb' }, { name: 'Page Header', slug: 'page-header' },
      { name: 'Tabs', slug: 'tabs' }, { name: 'Input Field', slug: 'input' }, { name: 'Select', slug: 'select' }, { name: 'Card', slug: 'card' },
      { name: 'List Row', slug: 'list-row' }, { name: 'Status Badge', slug: 'status-badge' }, { name: 'Button', slug: 'button' },
    ],
    states: [
      { value: 'list', label: '글 목록' },
      { value: 'read', label: '글 읽기' },
    ],
    do: [
      '필독 글은 배지를 붙이고 정렬과 상관없이 맨 위에 둬요',
      '읽는 화면은 본문 폭을 좁혀 한 줄이 너무 길지 않게 해요',
      '첨부 파일은 이름과 크기, 내려받기 버튼을 한 줄에 둬요',
    ],
    dont: [
      '댓글 수나 새 글 표시를 파란색으로 칠해 강조색을 늘리지 않아요',
      '본문 안에 글쓰기 · 고치기 버튼을 여러 개 늘어놓지 않아요',
      '글 줄을 카드 격자로 깔지 않아요(제목으로 고르는 화면)',
    ],
    small: ['왼쪽 메뉴는 숨고 맨 위 햄버거로 열어요', '검색과 정렬이 한 줄에 안 들어가면 아래로 내려가요'],
    spec: [
      { area: '목록 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '읽기 폭', value: 'Container size="sm" (최대 720)' },
      { area: '글 줄', value: 'Card flush + ListRow (줄 사이 line-neutral 1)' },
      { area: '글 줄 ↔ 페이지 이동', value: 'Stack gap="xs" (12)' },
      { area: '글 제목', value: '16 · Medium, 쓴 사람 · 날짜는 ListRow description' },
      { area: '본문', value: '16, 줄 간격 1.7, label-neutral' },
      { area: '읽기 덩어리 사이', value: 'Stack gap="xl" (32), 덩어리 위 선 line-neutral' },
    ],
    notes: [
      'state prop(list · read)은 미리보기 전환용이에요. 템플릿 안에서도 글을 누르면 읽기로, [목록으로]면 목록으로 바뀌어요',
      '실제 앱에서는 글 읽기를 /board/[id] 같은 별도 주소로 두고, 목록의 ListRow 에 href 를 줘요',
      '글 머리는 상세 템플릿처럼 PageHeader description 에 StatusBadge 와 글을 Inline 으로 함께 넣어요',
    ],
  },
  {
    slug: 'footer',
    name: '푸터',
    desc: '회사 정보와 링크를 모은 화면 맨 아래',
    lead: '화면 맨 아래 바닥이에요. 누가 만든 서비스인지와 약관 · 문의처를 알려 주고, 자주 가는 곳으로 바로 가게 해요.',
    frame: 1,
    when: '밖에 공개하는 서비스나 랜딩처럼 회사 정보 · 약관을 밝혀야 하는 화면, 또는 메뉴에 다 못 넣은 링크를 모아 둘 때 써요.',
    notFor: [['landing', '랜딩 맨 아래 한 줄이면 랜딩 템플릿의 바닥으로 충분해요'], ['dashboard', '매일 쓰는 앱 화면에는 바닥을 두지 않는 편이 좋아요']],
    structure: [
      { title: '서비스', desc: '로고가 있는 서비스는 로고, 없으면 서비스 이름 글자만. 링크 묶음형은 아래에 한 줄 소개를 붙여요' },
      { title: '링크 묶음', desc: '링크 묶음형만. 서비스 · 지원 · 회사처럼 제목 아래 링크 몇 개씩, 넓으면 옆으로 늘어서요' },
      { title: '약관 링크', desc: '이용약관 · 개인정보처리방침 · 고객센터. 개인정보처리방침만 굵게' },
      { title: '회사 정보', desc: '회사 이름 · 대표 · 사업자등록번호 · 주소 · 문의처를 세로선으로 나눠 한 줄에' },
      { title: '저작권', desc: '맨 아래 작은 글씨로' },
    ],
    components: [{ name: 'App Shell' }, { name: 'GNB', slug: 'gnb' }],
    states: [
      { value: 'company', label: '회사 정보형' },
      { value: 'links', label: '링크 묶음형' },
    ],
    do: [
      '본문이 짧아도 바닥은 화면 아래에 붙여요',
      '화면과 같은 흰 바탕에 위쪽 선 하나로만 구분해요',
      '개인정보처리방침은 굵게 해서 찾기 쉽게 해요',
    ],
    dont: [
      '바닥을 진한 색 띠로 칠하지 않아요',
      '링크 묶음을 네 열 넘게 늘어놓지 않아요',
      '메뉴에 있는 링크를 바닥에 그대로 한 번 더 늘어놓지 않아요',
    ],
    small: ['링크 묶음이 두 열로, 더 좁으면 한 열로 쌓여요', '회사 정보 · 약관 링크가 넘치면 다음 줄로 내려가요'],
    spec: [
      { area: '본문 폭', value: 'Container size="lg" (최대 1200)' },
      { area: '위아래 여백', value: '회사 정보형 32(spacing-xl), 링크 묶음형 48(spacing-3xl). 위쪽 선 line-neutral 1' },
      { area: '서비스', value: '로고는 높이 20(다크 모드는 어두운 배경용 로고), 로고가 없으면 글자 16 · Bold label-normal. 소개 14 label-alternative' },
      { area: '링크 묶음', value: 'grid auto-fit (140 이상), 사이 32. 제목 14 · Bold, 링크 14 label-alternative, 제목 ↔ 링크 16 · 링크 사이 12' },
      { area: '약관 링크', value: '14(링크 묶음형 아래 줄은 12) label-alternative, 굵게는 Bold label-normal, 사이 16' },
      { area: '회사 정보 · 저작권', value: '12 label-alternative, 세로선 1×10 line-neutral, 사이 12' },
    ],
    notes: [
      'groups 를 주면 링크 묶음형, 안 주면 회사 정보형으로 그려요. 없는 줄은 값을 안 주면 빠져요',
      'AppShell 본문(main)은 높이를 채우지 않아요. 바닥을 화면 아래에 붙이려면 본문을 min-height: calc(100dvh - 56px) 세로 flex 로 감싸고 내용 칸에 flex: 1 0 auto 를 줘요',
      '회사 정보 값(대표 · 사업자등록번호 · 주소)은 견본이에요. 실제 회사 정보로 바꿔요',
      'brand 에 글자를 주면 서비스 이름으로, <img> 를 주면 그대로 그려요. 로고는 다크 모드용을 따로 두고 html[data-theme] 로 바꿔요',
    ],
  },
];

export const templateBySlug = (slug: string) => TEMPLATES.find((t) => t.slug === slug);
