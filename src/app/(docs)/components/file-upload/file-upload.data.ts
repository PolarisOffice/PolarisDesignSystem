/** File Upload 스펙 — 정본: Figma Action → File Upload · File Upload Item(2026-12 신설) */
import type { FileUploadItem } from '@polarisoffice/pds-react';

const MB = 1024 * 1024;

/** 견본 파일 목록 — 끝남 · 올리는 중 · 실패. 서버 컴포넌트(Design 탭)도 쓰므로 client 파일이 아니라 여기 둔다 */
export const SAMPLE_FILES: FileUploadItem[] = [
  { id: 'a', name: '12월 고객사 출장 계획서.pdf', size: 1.2 * MB },
  { id: 'b', name: '현장 사진.jpg', status: 'uploading', progress: 60 },
  { id: 'c', name: '설계 도면 원본.pdf', status: 'error', error: '30MB를 넘어 올리지 못했어요.' },
];

export const FILE_UPLOAD_ANATOMY = [
  { n: '01', title: 'Area', desc: '누르거나 파일을 끌어다 놓는 곳. 영역형은 전체가 버튼, 입력칸형은 오른쪽 [파일 선택]' },
  { n: '02', title: 'Guide', desc: '무엇을 하면 되는지와 형식 · 크기 안내' },
  { n: '03', title: 'File list', desc: '고른 파일. 한 줄씩 카드로 쌓고 끝남 · 올리는 중 · 실패를 보여 줘요. X 로 빼요' },
] as const;

export const FILE_UPLOAD_VARIANTS = [
  { title: 'Dropzone', desc: '파일을 올리는 게 그 화면의 주된 일일 때. 배경 제거 · 문서 일괄 등록처럼요. 높이 200 영역 전체를 누르거나 끌어다 놓아요.' },
  { title: 'Field', desc: '폼 안의 한 항목일 때. 신청서 첨부처럼요. 오른쪽 [파일 선택]을 눌러요. 크기는 Input Field 와 같은 lg 48 · md 40 · sm 32 예요.' },
] as const;

export const FILE_UPLOAD_SIZES = [
  { size: 'lg', title: 'lg 48', desc: '큰 폼. 767px 이하에서는 크기를 주지 않아도 lg 예요' },
  { size: 'md', title: 'md 40', desc: '기본' },
  { size: 'sm', title: 'sm 32', desc: '조밀한 표 · 툴바 · 필터 줄' },
] as const;

export const FILE_UPLOAD_STATES = [
  { title: '기본', desc: '옅은 회색 테두리' },
  { title: '호버', desc: '영역형은 배경이 회색으로 바뀌고 아이콘이 진해져요' },
  { title: '끌어다 올림', desc: '파일을 끌어다 올리면 강조색 점선 · 옅은 강조색 배경으로 바뀌고 "여기에 놓으면 올라가요"가 떠요' },
  { title: '비활성', desc: '면이 회색으로 바뀌고 글자가 흐려져요' },
] as const;

export const FILE_UPLOAD_ITEM_STATES = [
  { title: '끝남 (Done)', desc: '파일 종류와 크기(PDF · 1.2MB)' },
  { title: '올리는 중 (Uploading)', desc: '진행 막대와 몇 %인지' },
  { title: '실패 (Error)', desc: '빨간 글자로 이유(예: 30MB를 넘어 올리지 못했어요.)' },
] as const;

export const FILE_UPLOAD_SPEC = [
  { prop: 'Dropzone min-height', value: '200px', desc: '안쪽 여백 32px 16px · 아이콘 · 문구 사이 12px' },
  { prop: 'Dropzone border-radius', value: '12px', desc: '--radius-md' },
  { prop: 'Field lg', value: '48px · 버튼 40 · 왼쪽 16px', desc: '모서리 12px. 767px 이하 기본' },
  { prop: 'Field md', value: '40px · 버튼 32 · 왼쪽 12px', desc: '모서리 8px. 기본' },
  { prop: 'Field sm', value: '32px · 버튼 24 · 왼쪽 10px', desc: '모서리 8px. 조밀한 표 · 툴바' },
  { prop: 'Field button', value: 'Button gray', desc: '테두리 안쪽에서 위 · 아래 · 오른쪽 모두 3px. 글자 "파일 선택"(buttonLabel 로 바꿀 수 있어요)' },
  { prop: 'border', value: '1px solid --color-line-neutral', desc: '오류 --color-state-error' },
  { prop: 'background (hover)', value: '--color-interaction-hover', desc: '영역형만' },
  { prop: 'drag', value: '1px dashed --color-accent-normal', desc: '배경 강조색 8%' },
  { prop: 'icon', value: 'file-plus 32px', desc: '--color-label-assistive · 호버 --color-label-neutral · 끌어다 올림 강조색' },
  { prop: 'title', value: '14px · 500 · --color-label-neutral', desc: '--typography-body2' },
  { prop: 'guide', value: '12px · --color-label-assistive', desc: '--typography-caption1' },
  { prop: 'file row', value: '1px solid --color-line-neutral · 12px', desc: '한 줄씩 카드 · 안쪽 여백 8px 8px 8px 12px · 줄 사이 8px · 파일 그림 24px' },
  { prop: 'file name', value: '13px · 500 · --color-label-normal', desc: '--typography-body3 · 길면 말줄임' },
  { prop: 'file meta', value: '11px · --color-label-alternative', desc: '--typography-caption2 · 실패 이유는 --color-state-error' },
  { prop: 'progress', value: 'ProgressBar determinate · 최대 240px', desc: '' },
  { prop: 'remove', value: 'IconButton ghost 28 · close', desc: '누르면 카드가 흐려진 뒤 접혀요(250ms · --ease-in-out). 동작 줄이기 설정이면 바로 없어져요' },
] as const;

export const FILE_UPLOAD_GUIDELINES = [
  '브라우저 기본 파일 입력칸(파일 선택 · 선택된 파일 없음)을 쓰지 않아요. 대신 File Upload 를 써요.',
  '올리는 게 화면의 주된 일이면 영역형, 폼의 한 칸이면 입력칸형을 써요.',
  '입력칸형은 같은 줄 · 같은 폼의 입력칸과 같은 크기로 맞춰요.',
  '고를 수 있는 형식과 크기를 미리 안내해요. 영역형은 영역 안에, 입력칸형은 Form Field 도움말에 적어요.',
  '형식 · 크기가 맞지 않는 파일을 조용히 버리지 않아요. 목록에 남기고 빨간 글자로 이유를 보여 줘요.',
  '올리는 데 시간이 걸리면 진행률을 보여 줘요. 다 올라갈 때까지 저장 버튼을 막아요.',
] as const;

/** Code 탭 Implementation Notes — prop 이름이 드는 규칙 */
export const FILE_UPLOAD_CODE_RULES = [
  '목록은 앱이 들고 있어요. onSelect(accepted, rejected) 로 받은 파일을 files 에 넣어 돌려줘요.',
  'rejected 도 files 에 status: "error" 와 이유(error)를 넣어 보여 줘요. reason 은 "type"(형식) 또는 "size"(크기)예요.',
  'X 를 누르면 카드가 접힌 뒤에 onRemove 가 와요. 앱은 files 에서 빼기만 하고 애니메이션을 따로 넣지 않아요.',
  '올리는 중에는 status: "uploading" 과 progress(0~100)를 갱신해요.',
  'accept · maxSize 는 고를 때 한 번 거르는 것뿐이에요. 서버에서도 다시 확인해요.',
  '입력칸형 크기는 size 로 줘요(lg · md · sm). 같은 줄의 InputField · Select 와 같은 값을 줘요.',
  '폼에서는 FormField 안에 넣어요. 제목 · 도움말 · 오류 문구는 FormField 가 맡고, 오류면 테두리가 저절로 바뀌어요.',
] as const;
