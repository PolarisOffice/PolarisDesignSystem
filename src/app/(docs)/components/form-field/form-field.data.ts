/** Form Field 스펙 — 정본: Figma Action → Form Field(2026-10-26 신설, 초안 3973:4264 승격) */

export const FORM_FIELD_ANATOMY = [
  { n: '01', title: 'Label', desc: '입력칸 위에 항상 보이는 제목' },
  { n: '02', title: 'Required', desc: '필수 항목 표시(*). 오류색' },
  { n: '03', title: 'Control', desc: '입력칸 하나. Input Field · Textarea · Select · Segment Control · Radio Group · Date Picker' },
  { n: '04', title: 'Message', desc: '도움말 한 줄. 오류가 있으면 오류 문구가 이 자리를 대신해요' },
] as const;

export const FORM_FIELD_CONTROLS = [
  { title: 'Input Field', desc: '한 줄 값. 폼에서는 MD(40) 크기를 기본으로 써요' },
  { title: 'Textarea', desc: '두 줄 넘는 글' },
  { title: 'Select', desc: '정해진 목록에서 하나 고르기' },
  { title: 'Segment Control', desc: '짧은 선택지 2~4개 중 값 하나 고르기(처음부터 골라져 있어도 되는 값). Form Field 안에서는 Outlined(Figma Secondary)가 기본이에요' },
  { title: 'Radio Group', desc: '읽고 골라야 하는 선택 — 선택지에 설명이 필요하거나, 아직 안 고른 상태가 필요하거나(설문·필수 선택), 선택지가 5개 이상일 때' },
  { title: 'Date Picker', desc: '날짜 하나, 또는 기간(시작일 ~ 종료일)을 칸 하나로 받아요' },
] as const;

export const FORM_FIELD_SPEC = [
  { prop: 'label', value: '14px · 500 · --color-label-neutral', desc: '--typography-body2' },
  { prop: 'label ↔ *', value: '2px', desc: '--spacing-4xs' },
  { prop: 'label ↔ control', value: '8px', desc: '--spacing-2xs' },
  { prop: 'control ↔ message', value: '8px', desc: '--spacing-2xs' },
  { prop: 'helper', value: '12px · --color-label-alternative', desc: '--typography-caption1' },
  { prop: 'error', value: '아이콘 14 + 12px · --color-state-error', desc: '도움말과 같은 크기 · InputField 오류와 같은 모양 · role="alert" 로 읽어 줘요' },
] as const;

export const FORM_FIELD_GUIDELINES = [
  '폼 항목은 Form Field 로 감싸요. 입력칸 종류가 달라도 제목·문구 자리와 간격이 같아져요.',
  '저장 버튼으로 한꺼번에 보내는 정보에 써요. 바꾸면 바로 적용되는 설정(테마·언어·알림)은 List Row 로 그려요.',
  '폼의 입력칸은 MD(40) 크기를 기본으로 써요. 제목이 칸 안에 들어가는 XL(52)는 로그인처럼 칸이 한두 개뿐인 화면에만 써요.',
  '날짜는 Date Picker 로 받아요. 시작일과 종료일은 칸 두 개로 나누지 않고 기간(range) 하나로 받아요.',
  '값 하나 고르기는 선택지가 짧고 바로 통하면 Segment Control(Outlined), 설명이 필요하거나 아직 안 고른 상태가 필요하면 Radio Group 을 넣어요. 폼 안에 Pill 세그먼트를 쓰면 파란 면이 여럿 생겨요.',
  '오류 문구는 Form Field 가 보여 줘요. 입력칸에 오류 문구를 따로 달면 두 번 보여요.',
  '도움말은 한 줄로 짧게 써요. 오류가 생기면 오류 문구가 도움말 자리를 대신해요.',
  '필수 항목에만 * 를 붙여요. 대부분이 필수면 선택 항목에 "(선택)" 을 붙이는 편이 나아요.',
  '항목 사이 간격은 Layout 의 "폼 항목 사이" 값을 따라요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙(Design 탭 Guidelines 는 말로만) */
export const FORM_FIELD_CODE_RULES = [
  'InputField · Select 의 기본 크기가 md(40)라 폼에서는 size 를 따로 안 줘도 돼요. xl 은 FormField 밖 로그인형 화면에만 써요.',
  '오류 문구는 FormField 의 error 로만 줘요. FormField 가 입력칸에 invalid 를 넣어 테두리만 바꿔요. 입력칸에 error 를 같이 주면 문구가 두 번 보여요.',
  '넣을 수 있는 칸은 InputField · Textarea · Select · SegmentControl · RadioGroup · DatePicker · FileUpload 예요. 모두 제목 · helper · error · required 연결을 FormField 에서 받아요.',
  '날짜는 InputField type="date" 대신 DatePicker 를 써요. 기간은 시작일·종료일 칸 두 개가 아니라 DatePicker mode="range" 하나로 받아요.',
  'FormField 안의 DatePicker 는 label 을 주지 않아요(제목은 FormField 몫). 크기는 데스크톱 md(40) · 767px 이하 lg(48), 폭은 칸을 채워요 — 폭은 폼 레이아웃(두 칸 그리드 등)으로 정해요.',
  'FormField 안의 SegmentControl 은 variant 를 안 적으면 outlined 예요. 폼 안 값 고르기에 pill 을 쓰지 않아요.',
  '선택지 이름만으로 뜻이 안 통하거나, 고르지 않은 상태가 필요하거나, 선택지가 5개 이상이면 SegmentControl 대신 RadioGroup 을 써요. 라디오 레이블은 문장으로 써도 돼요.',
  '항목 사이는 Stack gap="sm" 으로 쌓아요.',
] as const;
