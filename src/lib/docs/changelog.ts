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
    version: '2.2.0',
    date: '2026.12.28',
    summary: '파일을 골라 올리는 File Upload 를 추가했고, 날짜 선택기에서 제목을 눌러 월·연도로 바로 건너갈 수 있게 됐어요.',
    added: [
      '**FileUpload** 파일을 골라 올리는 칸을 추가했어요. 화면의 주된 일이면 영역형(`variant="dropzone"`), 폼의 한 칸이면 입력칸형(기본)을 써요. 입력칸형은 Input Field 와 같은 `size` lg 48 · md 40 · sm 32 가 있어요. 고른 파일은 아래 목록에 끝남 · 올리는 중 · 실패로 보이고, X 를 누르면 부드럽게 접히며 빠져요.',
      '**FilePlusIcon** 파일 더하기 아이콘을 추가했어요.',
    ],
    changed: [
      '**DatePicker** 달력 제목(예: 2026년 12월)을 누르면 12개월 칸, 한 번 더 누르면 12년 칸으로 바뀌어요. 연도를 넘나드는 날짜를 한 달씩 넘기지 않고 고를 수 있어요. 코드는 그대로 쓰면 돼요.',
      '**DatePicker · Calendar** 고를 수 있는 처음과 끝 날짜를 `minDate` · `maxDate`로 정할 수 있어요. 벗어난 날 · 월 · 연도 · 빠른 선택은 흐려지고 눌리지 않아요. 직접 쳐서 벗어나면 칸 아래에 알려 줘요.',
      '**Checkbox** sm 미선택 테두리를 2에서 1.5로 가늘게 했어요. md는 그대로 2예요.',
    ],
  },
  {
    version: '2.1.0',
    date: '2026.11.30',
    summary: '화면 맨 아래 바닥(푸터) 템플릿과 알약 배지(PillBadge)가 들어오고, 폼 안 세그먼트 · 라디오 · 날짜 선택기가 FormField와 연결됐어요.',
    breaking: [
      '**IconButton** 아이콘을 한 단계 키웠어요. 40은 24, 32는 20이에요(28은 16 그대로). 레이블이 없어 같은 높이의 Button보다 크게 써요. 넓은 팝업 닫기 · Pagination 이전 · 다음 · GNB 메뉴도 같이 커져요. 아이콘 크기는 버튼이 정하니 `size`를 적지 않아도 돼요.',
      '**Popup** 제목 줄을 정리했어요. X는 20으로 커지고 제목 첫 줄 옆 위쪽에 서요. 제목과 본문 좌우 여백은 버튼 개수와 상관없이 8이라, 버튼 하나짜리 팝업은 제목이 4만큼 안쪽에서 시작해요. 넓은 팝업은 X를 켜도 머리 높이가 그대로예요.',
      '**SegmentControl** FormField 안에서 `variant`를 안 적으면 Outlined(Figma Secondary)로 그려요. 폼 밖 기본은 그대로 Pill이에요. 폼 안에서 Pill이 필요하면 `variant="pill"`을 적어 주세요.',
      '**SegmentControl** 크기를 안 적으면 767 이하 화면에서 48로 그려요. Button · InputField · Select와 높이가 맞아요. 40이 필요하면 `size="md"`를 적어 주세요.',
    ],
    added: [
      '**FooterTemplate** 화면 맨 아래 바닥 템플릿을 추가했어요. `groups`를 주면 링크 묶음형, 안 주면 회사 정보형으로 그려요.',
      '**FormTemplate** 제목 옆 보조 동작(`moreActions`)을 받아요. 삭제 · 불러오기처럼 가끔 쓰는 동작을 두고, 좁은 화면에서는 ⋯ 메뉴로 접혀요.',
      '**Checkbox** 레이블 아래 한 줄 설명(`description`)을 추가했어요. 설명까지 눌리고, 박스는 레이블 줄에 맞춰요.',
      '**PillBadge** 진한 색 알약 배지를 추가했어요. NewBadge를 넓힌 것으로, 글자와 색(`tone`)을 마음대로 쓰고 크기는 lg · md · sm이에요. `xs`(18)는 한 글자 · 숫자를 담는 동그라미예요.',
    ],
    changed: [
      '**Popup** 본문 아래에 입력칸 같은 컴포넌트를 넣는 `content`를 추가했어요. 본문 글자 아래 · 버튼 위에 놓이고, 글자 없이 입력칸만 둘 때는 children을 비워요.',
      '**Popup** 버튼이 둘 · 셋인 팝업에도 `closable`로 제목 오른쪽 X를 켤 수 있게 했어요.',
      '**Badge**에 색(`tone`)을 추가했어요. neutral(기본) · red · blue · green · orange · purple이 있고, 글자는 마음대로 써요.',
      '**Badge**에 한 글자 네모 `size="xs"`(18)를 추가했어요. 다른 크기와 같은 옅은 색이에요.',
      '**FormField** SegmentControl · RadioGroup · DatePicker도 넣을 수 있어요. 제목이 이름이 되고 도움말 · 오류 · 필수가 연결돼요.',
      '**DatePicker** FormField 안에서는 자기 제목을 그리지 않고 폼 크기(40 · 767 이하 48)로, 폭은 칸을 채워요. `label`을 주던 FormField 밖 화면은 그대로예요.',
      '**SegmentControl · RadioGroup**에 `aria-label` · `aria-labelledby` · `aria-describedby`를 줄 수 있어요.',
      '**InputField** `type`이 date · month · week · datetime-local이면 개발 중에 DatePicker를 쓰라고 알려 줘요.',
      '**Pagination** 넓은 화면(768 이상)에서는 지금 페이지 양옆 번호를 2칸씩 보여 줘요. 100쪽 중 47쪽이면 `1 … 45 46 47 48 49 … 100`이에요.',
      '**Pagination** 이전 · 다음 · 번호 버튼 모서리를 8로 맞췄어요. 같은 높이(32)의 Button · IconButton과 같은 규칙이에요.',
      '**InputField · FormField** 오류 문구를 도움말과 같은 12로, 아이콘을 14로 줄였어요. 도움말이 오류로 바뀌어도 글자 크기와 줄이 그대로예요.',
      '**GNB · ListRow** Figma 아이콘을 직접 그린 선에서 아이콘 컴포넌트로 바꿨어요. ListRow 이동 화살표는 코드도 새 chevron-right 모양이에요.',
      '**Select** 화살표를 Figma 아이콘 세트 그림으로 맞췄어요. 48 · 40 · 32 · 28에서 화살표가 상자에 맞게 조금 작고 가늘어졌어요(52는 그대로예요).',
      '**Toast** 닫기 아이콘을 새 close 16(선 1)으로 바꿨어요. 누르는 자리는 24 그대로예요.',
      '**아이콘** 공용 아이콘을 지금 Figma Icon 세트(11/20 개정)에 맞췄어요. Search · Filter · Menu · User · Download · Calendar · More(⋯) 모양이 바뀌었고(User · Download 선도 1.5로), ListRow 이동 화살표와 Toast 닫기가 조금 작아졌어요.',
      '**컴포넌트 안 아이콘** 18을 16으로 맞췄어요. Pagination · LNB · Menu · InputField 왼쪽 아이콘 · Select(md) · DatePicker 달 넘김 · AppShell 닫기예요.',
      '**SegmentControl** 아이콘은 기본으로 붙지 않아요(Figma Show Icon 꺼짐). 넣을 때는 `items[].icon`으로 넣고, 크기는 lg 24 · md · sm 16이에요.',
      '**IconButton** 가이드 페이지를 새로 만들었어요(2.0.0 부터 있던 컴포넌트예요). Ghost · Filled, 크기 3가지, 상태 4가지, 툴팁 규칙을 담았어요.',
      '**IconButton** 모서리를 같은 높이의 Button과 맞췄어요. 40 · 32는 8, 28은 6이에요.',
      '**Button** 아이콘 크기를 정했어요. 64 · 54 · 48은 24, 40은 20, 32 · 24는 16이에요.',
      '**Iconography** 가이드를 새 아이콘 기준으로 바꿨어요. 사이즈는 16 · 20 · 24 · 32(18 없음)이고, 값은 선의 중심 기준이에요. Badge Icons · Naming 규칙을 더했어요. Badge Icons 견본은 11/24 개정 모양이에요(file-plus · file-link · book-open-01).',
      '**Card · ListRow** Card `flush` 안의 ListRow가 카드 제목과 같은 선(안쪽 20)에서 시작해요. 따로 주던 `style={{ paddingInline: 20 }}`은 이제 없어도 돼요.',
      '**PageHeader** 좁은 화면 ⋯ 메뉴에서 아이콘이 없는 항목 앞에 빈 칸이 생기던 것을 없앴어요.',
      '**입력 폼 템플릿** 가이드에 켜고 끄기는 Checkbox, 여러 개를 붙이는 항목은 카드, 삭제는 제목 옆 보조 동작, "(선택)" 쓰지 않기, 짧은 값도 칸 폭 꽉 채우기를 더했어요. 견본 화면도 이 규칙대로 바꿨어요.',
      '**Tabs** 탭 안에 탭을 두지 않아요. 지난 지침의 "Primary 아래 Secondary"를 빼고, 탭 아래에서 한 번 더 나눌 때는 체크 없는 선택 칩이나 Segment Control Outlined처럼 한 단계 가벼운 컨트롤을 쓰도록 바꿨어요. Chip · Segment Control 지침에도 이 자리를 더했어요.',
      '**NewBadge**는 그대로 동작하지만 새로 쓰지 않아요. 알약 New는 `<PillBadge>New</PillBadge>`, N 표시는 `<PillBadge size="xs">N</PillBadge>`(빨강 동그라미)를 써요. Card의 `isNew`도 이 모양으로 바뀌었어요.',
    ],
    fixed: [
      '**Textarea** 비활성일 때 안내 문구가 활성 때와 똑같이 보이던 문제를 고쳤어요. 입력한 글자 · 안내 문구 · 글자 수가 함께 흐려져요.',
    ],
  },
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
