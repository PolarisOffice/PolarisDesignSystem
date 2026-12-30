/**
 * 컴포넌트 카탈로그 — 목록 페이지·사이드바 분류·(후일) MCP 가 공유하는 단일 소스.
 * 원본 `docs/components/index.md` 의 카드 4그룹을 그대로 옮겼다.
 *
 * `slug` 는 라우트이자 컴포넌트 식별자다. Phase 5 에서 살아있는 컴포넌트를 만들 때
 * 파일명은 `toPascalCase(slug).tsx` 규약을 따른다 — 그래야 나중에 MCP 의
 * `componentSavePath()` 가 계산하는 저장 경로와 어긋나지 않는다.
 */

export interface ComponentEntry {
  slug: string;
  name: string;
  desc: string;
  /** 추가된 패키지 버전 — changelog `isNew()` 가 현재 버전과 대조해 "New" 배지를 켠다(다음 minor 에서 저절로 꺼짐) */
  since?: string;
}

export interface ComponentGroup {
  label: string;
  items: ComponentEntry[];
}

/**
 * 소분류와 순서는 **Figma 원본의 컴포넌트 그룹**을 그대로 따른다
 * (Feedback → Action → Overlay → Contents, 2026-09-18). 디자인에서 쓰는 이름과
 * 순서가 문서에서 달라지면 같은 것을 두 이름으로 부르게 된다.
 */
export const COMPONENT_GROUPS: ComponentGroup[] = [
  {
    label: 'Feedback',
    items: [
      { slug: 'loading', name: 'Loading', desc: '처리 중임을 알리는 표시예요. 원형·막대·Skeleton 세 가지가 있어요.', since: '1.1.0' },
      { slug: 'popup', name: 'Popup', desc: '사용자의 확인이 필요한 경우 표시되는 모달 컴포넌트예요.' },
      { slug: 'toast', name: 'Toast', desc: '화면에 일시적으로 나타나 상태나 결과를 안내하는 컴포넌트예요.' },
      { slug: 'tooltip', name: 'Tooltip', desc: 'UI 요소에 대한 추가 정보를 간략하게 제공하는 컴포넌트예요.' },
    ],
  },
  {
    label: 'Action',
    items: [
      // 그룹 내 이름 오름차순 정렬 (2026-08-13) — 새 항목도 알파벳 자리에 넣는다
      { slug: 'action-bar', name: 'Action Bar', desc: '폼·설정 화면 아래 저장·취소 버튼 줄이에요. 버튼 크기와 자리를 맞춰요.', since: '2.0.0' },
      { slug: 'button', name: 'Button', desc: '사용자의 액션을 유도하는 기본 인터랙션 컴포넌트예요.' },
      { slug: 'checkbox', name: 'Checkbox', desc: '여러 항목을 고르는 다중 선택 컴포넌트예요.' },
      { slug: 'chip', name: 'Chip', desc: '조건을 보여 주거나 여러 개를 고를 때 쓰는 알약 모양 칩이에요.', since: '1.2.0' },
      { slug: 'date-picker', name: 'Date Picker', desc: '날짜 하나나 기간을 고르는 입력칸과 달력이에요. 직접 칠 수도 있어요.', since: '1.2.0' },
      { slug: 'file-upload', name: 'File Upload', desc: '파일을 골라 올리는 칸이에요. 누르거나 끌어다 놓고, 고른 파일을 목록으로 보여 줘요.', since: '2.2.0' },
      { slug: 'form-field', name: 'Form Field', desc: '제목·필수 표시·입력칸·도움말을 한 묶음으로 놓는 폼 항목이에요.', since: '2.0.0' },
      { slug: 'gnb', name: 'GNB', desc: '화면 맨 위 한 줄이에요. 앱 이름·메뉴·도구 자리를 맞춰요.', since: '2.0.0' },
      { slug: 'icon-button', name: 'Icon Button', desc: '레이블 없이 아이콘만 있는 버튼이에요. 툴팁과 함께 좁은 자리에 써요.', since: '2.0.0' },
      { slug: 'input', name: 'Input Field', desc: '사용자로부터 텍스트를 입력받는 컴포넌트예요.' },
      { slug: 'lnb', name: 'LNB', desc: '화면 왼쪽 세로 메뉴예요. 메뉴가 많은 앱에서 GNB 와 짝으로 써요.', since: '2.0.0' },
      { slug: 'radio', name: 'Radio', desc: '여러 항목 중 하나만 고르는 단일 선택 컴포넌트예요.' },
      { slug: 'segment-control', name: 'Segment Control', desc: '몇 개 중 하나를 골라 보기 방식이나 설정 값을 바로 바꿔요.' },
      { slug: 'tabs', name: 'Tabs', desc: '한 화면 내에서 콘텐츠를 탭 단위로 구분하여 전환하는 컴포넌트예요.' },
      { slug: 'textarea', name: 'Textarea', desc: '여러 줄 글을 받는 입력칸이에요. 내용이 길면 늘어나요.', since: '2.0.0' },
      { slug: 'toggle', name: 'Toggle', desc: '켜짐/꺼짐 두 가지 상태를 즉시 전환할 때 사용해요.' },
    ],
  },
  {
    label: 'Overlay',
    items: [
      { slug: 'context-menu', name: 'Context & Menu Item', desc: '컨텍스트에 따라 옵션 목록을 오버레이로 표시하는 컴포넌트예요.' },
      { slug: 'select', name: 'Select', desc: '미리 정의된 옵션 목록에서 하나를 선택하는 컴포넌트예요.' },
    ],
  },
  {
    label: 'Contents',
    items: [
      { slug: 'badge', name: 'Badge', desc: '역할·분류·새 기능을 보여 주는 라벨이에요. 옅은 네모와 진한 알약 두 가지예요.', since: '2.1.0' },
      { slug: 'card', name: 'Card', desc: '정보 한 묶음을 담는 면이에요. 겉모양만 정하고 안은 다른 컴포넌트로 채워요.', since: '2.0.0' },
      { slug: 'list-row', name: 'List Row', desc: '목록·설정 화면의 한 줄이에요. 아이콘·제목·설명·오른쪽 자리를 맞춰요.', since: '2.0.0' },
      { slug: 'page-header', name: 'Page Header', desc: '화면 맨 위 제목·설명·버튼 자리를 화면마다 같게 맞춰요.', since: '2.0.0' },
      { slug: 'stack', name: 'Stack · Inline · Container', desc: '간격과 폭을 이름으로만 정하는 레이아웃 부품이에요.', since: '2.0.0' },
      { slug: 'status-badge', name: 'Status Badge', desc: '완료·오류 같은 상태를 점 하나로 보여 주는 배지예요.', since: '2.0.0' },
      { slug: 'table', name: 'Table', desc: '행과 열로 구성된 데이터를 시각적으로 정렬하여 표시해요.' },
    ],
  },
];
