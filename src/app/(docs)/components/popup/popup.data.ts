/** Popup 스펙 — 원본 `docs/components/popup.md`.
 * 2026-08-21 Web 사양으로 개편 (Figma 1065:27230 의 property=web 변형이 정본, 모바일은 추후 반영):
 * Title 18→16px, X 24→18px(2026-11-19 Icon B안에서 16, 2026-11-26 20), 버튼 48/45→32px·radius-sm·14px Medium·우측 정렬.
 * 2026-11-26(12월 배포): X 위쪽 정렬 · 제목 줄 위아래 6 · 좌우 8 통일, 본문 아래 슬롯(content)을 기본 크기에도. */

export const POPUP_ANATOMY = [
  { n: '01', title: 'Title', desc: '팝업의 목적을 나타내는 굵은 제목' },
  { n: '02', title: 'Close (X)', desc: '팝업을 닫는 아이콘 버튼. 선택적으로 사용' },
  { n: '03', title: 'Body', desc: '상황 설명 · 선택 안내 글자. 짧은 입력칸(1~2개)은 그 아래 슬롯(content)에' },
  { n: '04', title: 'Secondary Button', desc: '취소 또는 보조 액션. 선택적으로 사용' },
  { n: '05', title: 'Primary CTA', desc: '주요 액션 버튼. 항상 포함' },
  { n: '06', title: '다시 보지 않기 (Optional)', desc: '반복 노출 방지 옵션. 필요 시에만 사용' },
] as const;

/** `### 의도와 맥락` — 언제 Popup 을 쓰는가.
 *
 * sample 은 원래 한 줄 문자열(「제목」 — 본문 (버튼 / 버튼))이었는데, Design 탭이 예문을
 * 실물 Popup 으로 렌더하게 되며(2026-08-28 디자인 검토 반영) 제목·본문·버튼으로 분해했다 —
 * **문구는 구 문자열 그대로, 창작 없음**. 버튼 variant 도 새로 정한 게 아니라 같은 케이스를
 * 이미 렌더하던 Demo 탭 호출과 동일하다(01 = TwoBtnDemo 의 default/delete — Guidelines
 * "위험 액션의 Primary 는 Red 계열" 그대로, 03 = OneBtnDemo 의 primary). */
export const POPUP_CONTEXT = [
  {
    n: '01',
    title: '되돌릴 수 없는 액션 전 확인',
    desc: '삭제·초기화·탈퇴처럼 되돌리기 어려운 작업 전에 한 번 더 확인해요. TWO BTN 으로 취소 수단을 꼭 둬요.',
    sample: {
      title: '정말 삭제할까요?',
      body: '삭제된 데이터는 복구할 수 없습니다.',
      actions: [
        { label: '취소', variant: 'default' },
        { label: '삭제', variant: 'delete' },
      ],
    },
  },
  {
    n: '02',
    title: '선택을 요구하는 분기점',
    desc: '저장 여부·권한·약관 동의처럼 선택해야 흐름이 이어질 때 써요. 버튼 레이블은 선택지가 드러나게 구체적으로 써요.',
    sample: {
      title: '변경 사항을 저장할까요?',
      body: '저장하지 않으면 변경 내용이 사라집니다.',
      actions: [
        { label: '저장 안 함', variant: 'default' },
        { label: '저장', variant: 'primary' },
      ],
    },
  },
  {
    n: '03',
    title: '반드시 인지해야 하는 정보 전달',
    desc: "점검·결제 오류·필수 업데이트처럼 확인하고 넘어가야 할 정보를 전해요. ONE BTN('닫기'/'확인')에 X 는 없어요.",
    sample: {
      title: '서비스 점검 안내',
      body: '6월 30일 02:00–04:00 서비스 점검이 예정되어 있습니다.',
      actions: [{ label: '확인', variant: 'primary' }],
    },
  },
] as const;

export const POPUP_ANTI_CASES = [
  '응답이 필요 없는 알림(저장 완료 등)은 Toast',
  '오래 떠 있어야 하는 공지는 Banner/Alert',
  '입력칸이 3개 이상이면 넓은 팝업(size="wide"), 설명 · 첨부가 있는 긴 입력이나 여러 단계 작업은 입력 폼 화면',
  '버튼이 4개 이상이면 선택지를 줄이거나 전용 화면으로(삭제 같은 보조 동작이 있을 때만 3개)',
] as const;

export const POPUP_USAGE = {
  do: [
    '제목은 질문형(~할까요?)이나 명사형으로 짧게',
    'TWO BTN 은 오른쪽이 주요 CTA',
    "'닫기' 가 아닌 액션 버튼이면 X 추가",
    "'다시 보지 않기' 는 정보성 팝업에만",
    // 구 dont 목록에 있던 지시문 — 하라는 규칙이라 do 로 옮김(2026-09-18)
    '위험 액션의 Primary 는 Delete(Red) 버튼',
    '기본 팝업의 입력칸은 2개까지 — 3개 이상이면 size="wide"',
  ],
  dont: [
    '흐름을 불필요하게 막는 팝업 남발',
    '긴 본문을 팝업에 넣기(별도 페이지로)',
    '버튼 4개 이상. 3개는 삭제 같은 보조 동작이 따로 있을 때만, 그 버튼을 왼쪽 끝에',
  ],
} as const;

/**
 * 입력이 있을 때 무엇을 쓰나(2026-11-02) — 확인 · 짧은 입력은 기본 Popup, 입력칸 3개 이상은 Popup size="wide", 더 길면 화면.
 * 키 이름의 VS_ 가 pds.md 에서 "다른 컴포넌트와 구분" 으로 실린다.
 */
export const POPUP_VS_INPUT = [
  { title: '확인 팝업 (Popup)', desc: '삭제 · 저장 여부처럼 확인만 받을 때. 폭 400(좁은 화면은 화면 폭 - 32), 버튼 2개까지. 삭제 같은 보조 동작이 따로 있으면 3개.' },
  { title: '짧은 입력 팝업 (Popup)', desc: '이름 바꾸기 · 사유 적기처럼 입력칸 1~2개. content 에 InputField · Textarea 를 fullWidth 로 넣어요. 본문 글자 아래 · 버튼 위에 놓여요.' },
  { title: '넓은 팝업 (Popup size="wide")', desc: '업무 추가 · 송장 등록처럼 입력칸이 3개 이상일 때. 폭 480, 오른쪽 위 닫기(X), 본문만 스크롤, 버튼 줄 위 구분선. 바깥을 눌러도 닫히지 않아요.' },
  { title: '입력 폼 화면 (FormTemplate)', desc: '입력칸이 많거나 설명 · 첨부까지 있는 긴 입력, 여러 단계 작업은 팝업 대신 화면으로.' },
] as const;

export const POPUP_WIDE_CONTAINER = [
  { prop: 'width', value: '480px', desc: '좁은 화면은 화면 폭 - 32' },
  { prop: 'max-height', value: '100dvh - 64px', desc: '넘치면 본문만 스크롤' },
  { prop: 'border-radius', value: 'radius-lg (16px)', desc: '기본 팝업과 같음' },
  { prop: 'box-shadow', value: 'shadow-lg', desc: '기본 팝업과 같음' },
  { prop: 'overlay', value: '--color-layer-overlay', desc: '바깥을 눌러도 닫지 않음(X · Esc 로만)' },
  { prop: 'header padding', value: '16px 16px 8px 24px', desc: '제목 18 / 700 · 줄 높이 1.4 + 닫기 IconButton 32(아이콘 20). X 를 켜도 높이 49 그대로' },
  { prop: 'body padding', value: '8px 24px 24px', desc: 'FormField 사이 16(Stack gap sm)' },
  { prop: 'footer', value: 'padding 16px 24px · 위 구분선 line-neutral', desc: '버튼 기본 크기 40, 오른쪽이 주 버튼' },
] as const;

export const POPUP_X_RULES = [
  { case: "버튼 레이블이 '닫기'", x: '✗ 불필요 (닫기 버튼으로 대체)' },
  { case: 'Alert · 정보성 모달', x: '✗ 불필요' },
  { case: '버튼 레이블이 다른 액션 (ex. 하러가기)', x: '✓ 필요 (닫을 수단 제공)' },
  { case: '다시 보지 않기 포함 팝업', x: '✓ 필요' },
] as const;

export const POPUP_CONTAINER = [
  { prop: 'width', value: '400px', desc: '좁은 화면은 화면 폭 - 32(375 화면이면 343)' },
  { prop: 'border-radius', value: 'radius-lg (16px)', desc: '' },
  { prop: 'padding', value: '12px 16px 16px', desc: 'top / horizontal / bottom' },
  { prop: 'gap (header ↔ footer)', value: '24px', desc: '입력칸이 있으면 입력칸 ↔ 버튼도 24' },
  { prop: 'header padding (제목 · 본문 좌우)', value: '0 8px (spacing-2xs)', desc: '버튼 개수와 상관없음' },
  { prop: 'title row', value: 'padding 6px 0 (spacing-6) · X 와 gap 12 (spacing-xs)', desc: 'X 는 위쪽 정렬. 한 줄이면 36, 제목이 여러 줄이면 그만큼 늘어남' },
  { prop: 'content (본문 아래 슬롯)', value: 'padding-top 8px (spacing-2xs) · 항목 사이 16px (spacing-sm)', desc: '본문 글자 아래 · 버튼 위. 입력칸 같은 컴포넌트' },
  { prop: 'background', value: '--color-background-base (white)', desc: '' },
  { prop: 'box-shadow', value: 'shadow-lg', desc: '' },
  { prop: 'overlay', value: '--color-layer-overlay', desc: '배경 딤 처리(검정 50%)' },
] as const;

export const POPUP_BUTTON = [
  { prop: 'height', primary: '32px', secondary: '32px' },
  { prop: 'padding', primary: '0 10px', secondary: '0 10px' },
  { prop: 'border-radius', primary: 'radius-sm (8px)', secondary: 'radius-sm (8px)' },
  {
    prop: 'background',
    primary: '--color-accent-normal (#1d7ff9)',
    secondary: '--color-background-base (white)',
  },
  { prop: 'border', primary: 'none', secondary: '1px solid --color-line-neutral (#e8ebed)' },
  { prop: 'color', primary: '--color-static-white', secondary: '--color-label-normal (#26282b)' },
  { prop: 'font', primary: '14px / 500', secondary: '14px / 500' },
  { prop: '배치', primary: '우측 정렬 (오른쪽이 CTA)', secondary: 'Primary 왼쪽, 버튼 간 gap 8px' },
] as const;

export const POPUP_TYPOGRAPHY = [
  { el: 'Title', size: '16px', weight: '700', color: '--color-label-normal (#26282b)' },
  { el: 'Title line-height', size: '1.5', weight: '—', color: 'letter-spacing: 0' },
  { el: 'Body', size: '14px', weight: '400', color: '--color-label-neutral (#454c53)' },
  { el: '다시 보지 않기', size: '13px', weight: '500', color: '--color-label-assistive (#9ea4aa)' },
  {
    el: '다시보지않기 checkbox',
    size: '21×21px',
    weight: '—',
    color: 'border: 2px solid --color-line-normal (#c9cdd2), border-radius: 6px',
  },
  { el: 'Close (X) icon', size: '20×20px (close 20, 칸 20×24)', weight: '—', color: '--color-label-assistive (#9ea4aa)' },
] as const;
