import pdsPkg from '../../../packages/pds-react/package.json';

/**
 * 변경 이력 — 버전별로 무엇이 바뀌었는지 남기는 단일 소스(2026-09-18 신설).
 *
 * 세 곳이 읽는다:
 *  · `/changelog` 페이지 — 목록 그대로
 *  · 푸터 "업데이트 YYYY.MM.DD" — **날짜가 있는 첫 항목**의 날짜(구 PDS_UPDATED 손관리 상수 대체.
 *    빌드 시점 날짜를 쓰면 내용 없이 재빌드만 해도 바뀌어 거짓 신호가 되므로 릴리스에 묶는다)
 *  · 컴포넌트 목록의 "New" 배지 — `isNew()` (components-catalog `since` 와 대조)
 *
 * 쓰는 법: 컴포넌트·토큰을 바꾸면 **맨 위에** 새 버전 항목을 적되 `date: null` 로 둔다.
 * `npm run release:pds` 가 맨 위 항목의 version 이 새 버전과 같은지 확인하고 날짜를 그날로 채운다
 * (다르면 중단 — 이력 없이 발행되지 않게). 형식은 스크립트가 정규식으로 읽으므로
 * **첫 줄 `{ version: '…', date: … ,` 모양을 유지**할 것.
 *
 * 항목 쓰는 법(2026-10-30 — 길고 스펙이 섞여 안 읽힌다는 피드백으로 전부 다시 씀):
 *  · 한 항목 = `**이름**` + 한 문장. 할 일이 있을 때만 한 문장 더("48이 필요하면 `size={48}`을 적어 주세요.")
 *  · 같은 컴포넌트의 변경은 한 줄로 합친다. 숫자는 값 자체가 바뀐 때만(48 → 40) —
 *    높이·모서리·글자 크기는 컴포넌트 페이지 Specification 에 있다
 *  · 해요체 과거형("추가했어요", "고쳤어요"), 조사는 영어 이름에 바로 붙인다(Badge는, Card를)
 *  · `**굵게**` 와 `` `코드` `` 만 쓴다 — 페이지가 이 둘만 그린다
 */
export interface ChangelogEntry {
  version: string;
  /** 발행일 YYYY.MM.DD — null 이면 아직 발행 전(release:pds 가 채운다) */
  date: string | null;
  /** 이 버전을 한 문장으로 — 펼쳐 보이는 x.y.0 에 적는다 */
  summary?: string;
  /** 꼭 확인할 변경 — 올리면 화면이 달라지거나 코드를 고쳐야 하는 것. 버전 맨 위에 모인다 */
  breaking?: string[];
  /** 새로 생긴 것 — 새 컴포넌트·아이콘·토큰 (페이지에서 N 배지) */
  added?: string[];
  /** 바뀐 것 — 있던 컴포넌트에 생긴 기능·바뀐 값·동작 (페이지에서 U 배지) */
  changed?: string[];
  /** 고친 것 — 버그 */
  fixed?: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '2.0.0',
    date: '2026.11.05',
    summary: '화면 틀(GNB · LNB · AppShell)과 화면 템플릿, 폼 · 목록 · 카드 부품이 들어오고, 컨트롤 기본 크기가 40으로 바뀌었어요.',
    breaking: [
      '**Button** 기본 크기가 48에서 40이 됐어요. 48이 필요하면 `size={48}`을 적어 주세요.',
      '**InputField · Select · DatePicker** 기본 크기가 48에서 40이 됐어요. InputField와 DatePicker는 제목(`label`)이 있으면 그대로 52예요.',
      '**InputField · Select** `size="lg"`가 52에서 48이 됐어요. 52가 필요하면 `size="xl"`을 쓰세요.',
      '**SegmentControl** 기본 크기가 48에서 40, `sm`이 36에서 32가 됐어요.',
      '**Tabs** 높이가 `medium` 60에서 48, `small` 52에서 40으로 줄었어요.',
      '**Badge**는 이제 누를 수 없는 라벨이에요. 눌러서 켜고 끄던 곳은 `Chip type="select"`로 바꿔 주세요.',
    ],
    added: [
      '**Gnb · Lnb · AppShell** 화면 틀을 추가했어요. 메뉴가 5개 이하면 위쪽 메뉴, 더 많으면 왼쪽 메뉴를 써요.',
      '**템플릿** 화면 본문 9종(`ListTemplate` · `DetailTemplate` · `FormTemplate` · `DashboardTemplate` …)을 추가했어요. 컴포넌트처럼 import 하고 제목 · 문구 · 데이터만 채워요. 화면 틀은 들어 있지 않아서 AppShell로 감싸요.',
      '**PageHeader** 화면 맨 위 제목 영역을 추가했어요. 좁은 화면에서는 버튼을 32로 줄이고 보조 버튼(`moreActions`)을 더보기(⋯)로 접어요.',
      '**FormField · Textarea** 폼 항목과 여러 줄 입력칸을 추가했어요. 오류 문구는 FormField가 맡아요.',
      '**Stack · Inline · Container** 간격과 폭을 이름으로 정하는 레이아웃 부품을 추가했어요. Container의 `aside`로 본문 옆에 요약을 둘 수 있어요.',
      '**Card**를 추가했어요. 문서나 공지처럼 정보 한 묶음을 담고, 누르거나 고르는 카드로도 써요.',
      '**NewBadge · StatusBadge** 새 항목 표시와 진행 상태 배지를 추가했어요.',
      '**ListRow · ActionBar** 목록 한 줄과 화면 아래 버튼 줄을 추가했어요.',
      '**아이콘** 햄버거(`MenuIcon`)와 더보기(`MoreIcon`)를 추가했어요.',
      '**PdsProvider** 앱에 한 번 `<PdsProvider link={Link}>`를 두면 목록 줄 · 카드 · 메뉴 · 버튼의 링크가 Next.js 링크로 동작해요. 누를 때 페이지 전체를 다시 불러오지 않아요.',
      '**토큰** 상태색 success · warning · info와 페이지 기본 글꼴 · 글자색 · 바탕을 추가했어요.',
      '**Button** 면과 테두리가 없는 `variant="text"`를 추가했어요. 더 보기 · 초기화 같은 작은 보조 동작에 써요.',
      '**IconButton** 회색 면이 있는 `variant="filled"`를 추가하고, 누르는 동안 색(`interaction-pressed`)을 넣었어요.',
      '**Chip** 모바일(767 이하) 터치 크기 `size="lg"`(32)를 추가했어요.',
      '**Toggle** AI 기능에 쓰는 보라색 `tone="ai"`를 추가했어요. Checkbox의 tone과 같아요.',
      '**토큰** 간격 `spacing-6` · `spacing-10`을 추가했어요. 배지 · 메뉴 · 작은 입력칸처럼 컴포넌트 안쪽에서만 써요.',
    ],
    changed: [
      '**MenuItem**에 아이콘과 한 줄 설명을 붙일 수 있어요. 선택 색도 CSS 변수로 바꿀 수 있어요.',
      '**Tabs** 레이블 옆에 숫자(`count`)를 붙일 수 있어요.',
      '**Pagination**에 페이지 번호를 넣었어요. 처음 · 끝과 지금 주변만 보이고 나머지는 …로 접어서, 페이지가 많아도 끝까지 한 번에 가요.',
      '**InputField · Select** 칸 안에 제목이 들어가는 `xl` 크기와, 테두리만 바꾸는 `invalid`를 추가했어요. Select는 `aria-label`도 받아요.',
      '**InputField · Select** 모서리를 높이로 정해서 같은 높이의 Button과 맞췄어요. 48 이상은 12, 40 · 32는 8, 28은 6이에요. `xl`(52)이 8에서 12로 바뀌었어요.',
      '**SegmentControl** 크기를 Button과 같은 단계로 맞추고, Filled와 Outlined에 바탕 틀을 넣었어요.',
      '**SegmentControl**은 항상 하나가 골라져 있어요. `value`가 항목에 없으면 첫 항목이 골라진 모습이 돼요. 고르지 않은 상태가 필요하면 Radio를 쓰세요.',
      '**TableToolbar** 좁은 화면에서 검색칸이 한 줄을 다 쓰고, 나머지 칸과 오른쪽 버튼은 다음 줄에 나란히 놓여요.',
      '**Button · InputField · Select · DatePicker** 크기를 적지 않으면 767 이하 화면에서는 48로 그려요. 데스크톱은 그대로 40이에요.',
      '**InputField**에 글자 수(`showCount` + `maxLength`)를 붙일 수 있어요. Textarea와 같은 표기예요.',
      '**FormField** 오류 문구를 InputField처럼 아이콘과 글자로 보여 줘요.',
      '**Toggle** 크기를 MD 40×24 · SM 35×20으로 바꿨어요. 기본(MD)이 35×20에서 40×24로 커져요.',
      '**Button**을 ActionBar 안에 두면 크기와 폭을 ActionBar가 정해요.',
      '**Button**에 `href`를 주면 같은 모양의 링크로 그려요.',
      '**Popup** 본문에 입력칸을 넣을 수 있어요. 이름 바꾸기 · 사유 적기처럼 입력칸 1~2개는 기본 팝업, 3개 이상은 `size="wide"`(폭 480)를 써요. 넓은 팝업은 닫기(X) · Esc 로 닫고 바깥을 눌러도 닫히지 않아요.',
      '**Typography** 모바일 Caption2를 10에서 11로 올렸어요.',
      '**토큰** 글꼴에 시스템 대체 글꼴을 넣었어요.',
      '**토큰** 오류색(`state-error`)을 글자 대비 때문에 라이트는 한 단계 진하게(#cb4b4b), 다크는 한 단계 밝게 바꿨어요.',
      '**Toast** 높이를 내용에 맞췄어요. 긴 문구는 말줄임 없이 줄바꿈되고(단어 단위), 최대 폭은 560이에요(좁은 화면은 좌우 16을 남겨요).',
      '**Popup** 기본 폭이 343에서 400이 됐어요. 좁은 화면은 좌우 16을 남기고 채워서 375 화면에서는 그대로 343이에요.',
      '**Popup** 삭제 같은 보조 동작이 따로 있으면 버튼을 3개 둘 수 있어요. 첫 버튼이 왼쪽 끝으로 가요.',
      '**Popup** 제목이 길면 잘리지 않고 줄바꿈돼요. 버튼은 최소 폭 60을 둬서 "확인"처럼 짧은 버튼도 너무 좁아지지 않아요.',
      '**토큰** 보조 글자색(`label-alternative`)을 글자 대비 기준에 맞게 조금 진하게(#72777f) 바꿨어요. 다크에서는 `label-alternative` #8e8e8e, `label-neutral` #b0b0b0으로 밝혀 둘 사이 단계도 유지했어요.',
    ],
    fixed: [
      '**Select** 목록이 팝업이나 카드 안에서 잘리던 문제를 고쳤어요.',
      '**DatePicker** 휴대폰 화면에서 기간 달력이 화면 밖으로 나가던 문제를 고쳤어요. 좁은 화면(479 이하)에서는 빠른 선택이 달력 위 한 줄로 올라가요.',
      '**SegmentControl** Outlined가 흰 바탕에서 안 보이던 문제, 선택 글자가 너무 굵던 문제, 폼 항목 안에서 `hug`가 칸 폭을 꽉 채우던 문제를 고쳤어요.',
    ],
  },
  {
    version: '1.2.1',
    date: '2026.10.19',
    changed: [
      '**Table** 머리글 · 칸 여백 · 정렬 화살표를 줄였어요. 실제 목록 화면에서 너무 컸어요.',
      '**Badge**에 표 칸용 `sm` 크기를 추가하고, 글자 굵기를 낮췄어요.',
    ],
  },
  {
    version: '1.2.0', date: '2026.10.14',
    summary: 'Table을 실제 목록 화면에 쓸 수 있게 넓히고, Chip · DatePicker · Pagination이 들어왔어요.',
    added: [
      '**TableToolbar · Pagination** 표 위 검색 줄과 아래 페이지 이동을 추가했어요.',
      '**Chip** 걸린 조건을 보여 주는 칩과 눌러서 고르는 칩을 추가했어요.',
      '**DatePicker** 날짜 하나나 기간을 고르는 입력칸을 추가했어요.',
      '**아이콘** 검색 · 닫기 · 화살표 · 필터 · 정렬 · 달력 10종을 추가했어요.',
      '**토큰** 바탕과 반대 색의 면(`--color-layer-inverse`)을 추가했어요.',
    ],
    changed: [
      '**Table**에 정렬, 행 선택, 빈 상태와 로딩, 헤더 고정을 추가하고, 글자를 14로 줄였어요. 긴 글은 두 줄까지 보여 줘요.',
      '**InputField · Select** 작은 크기를 40 · 32 · 28로 맞추고, InputField에 지우기 버튼(`clearable`)을 넣었어요.',
      '**Checkbox · Radio** 작은 크기(`sm`)와 체크만 있는 Checkbox(`variant="check"`)를 추가했어요.',
      '**Tooltip** 바탕을 뒤 글자가 비치지 않는 진한 면으로 바꾸고, `portal` · `disabled`를 추가했어요.',
    ],
    fixed: [
      '**Table** 넘치면 오른쪽 열이 잘리던 문제를 고쳤어요. 이제 가로로 스크롤해요.',
      '**InputField** 크기를 안 준 왼쪽 아이콘이 자리보다 크게 그려지던 문제를 고쳤어요.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026.09.18',
    summary: '로딩 표시가 들어왔어요.',
    added: ['**ProgressCircle · ProgressBar · Skeleton** 로딩 표시를 추가했어요.'],
    changed: [
      '**Button** 로딩 중에도 버튼 색을 유지하고, 아이콘 자리에 스피너를 보여 줘요.',
      '**Dim** 스피너를 ProgressCircle로 바꿨어요.',
    ],
  },
  {
    version: '1.0.7',
    date: '2026.09.15',
    changed: ['**Button** `variant`에 기본값과 설명을 달았어요.', '**발행** npm 발행을 자동으로 바꿨어요.'],
  },
  {
    version: '1.0.6',
    date: '2026.09.09',
    fixed: ['**Button** Sub 버튼이 다크 모드에서 밝은 색으로 남던 문제를 고쳤어요.'],
  },
  {
    version: '1.0.5',
    date: '2026.09.04',
    changed: ['**라이선스** Apache-2.0으로 바꾸고, NOTICE를 법무팀 확정 문안으로 바꿨어요.'],
  },
  {
    version: '1.0.4',
    date: '2026.09.01',
    fixed: ['**Checkbox** 레이블 간격이 문서와 다르던 문제를 고쳤어요.'],
  },
  {
    version: '1.0.3',
    date: '2026.09.01',
    changed: ['**배포물** dist와 zip에서 내부 주석을 뺐어요.'],
    fixed: ['**Radio** 가운데 점이 한쪽으로 쏠리던 문제를 고쳤어요.'],
  },
  {
    version: '1.0.2',
    date: '2026.09.01',
    changed: ['**글꼴** Pretendard를 패키지가 불러오지 않아요. 프로젝트에서 불러와 주세요.'],
  },
  {
    version: '1.0.1',
    date: '2026.08.28',
    changed: ['**토큰** 모서리 단계를 다시 나눴어요.', '**Tabs** 선택 밑줄 규칙을 정했어요.', '**Tooltip**을 도형 하나로 그려요.'],
  },
  {
    version: '1.0.0',
    date: '2026.08.26',
    summary: '첫 발행이에요.',
    added: [
      '**컴포넌트 17종** Button · IconButton · InputField · Select · Toggle · Checkbox · Radio · Tabs · SegmentControl · Menu · Badge · Table · Tooltip · Toast · Popup · Dim · Credit과 토큰 CSS를 담았어요.',
    ],
  },
];

/** 현재 패키지 버전 — 빌드 시점 package.json */
export const PDS_VERSION: string = pdsPkg.version;

/** 푸터 "업데이트" 날짜 — 발행된(날짜 있는) 가장 최근 항목 */
export const PDS_UPDATED: string = CHANGELOG.find((e) => e.date)?.date ?? '';

const minor = (v: string) => v.split('.').slice(0, 2).join('.');

/**
 * 이 컴포넌트가 "새것"인가 — 추가된 버전(`since`)이 현재 버전과 같은 major.minor 면 참.
 * patch 릴리스(1.1.1)에서도 유지되고 다음 minor(1.2.0)에서 저절로 꺼진다 — 손으로 떼지 않는다.
 * 아직 발행 전(package.json 이 이전 버전)이면 거짓이라, 배지는 release:pds 와 함께 켜진다.
 */
export const isNew = (since?: string): boolean => Boolean(since) && minor(since!) === minor(PDS_VERSION);
