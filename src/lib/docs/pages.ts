import { IS_HOSTED, HOSTED_KIT_TITLE, HOSTED_KIT_DESCRIPTION } from '@/lib/hosting';

/**
 * 문서 페이지 메타 — 라우트별 H1 제목과 설명.
 *
 * 사이드바 라벨은 여기가 아니라 nav.ts 에 있다. 원본에서 **둘이 의도적으로 다르기 때문**이다
 * (사이드바 "Color System" ↔ H1 "컬러 시스템", 사이드바 "다운로드" ↔ H1 "리소스").
 * `title` 값은 VitePress 빌드 산출물의 실제 H1 에서 뽑았다.
 *
 * 용도: <title> 메타, prev/next 라벨, 검색·목록 UI.
 */

export interface PageMeta {
  /** 라우트 경로 (trailing slash 없음) */
  path: string;
  /** 페이지 H1 */
  title: string;
  /** <title>/메타 설명. 없으면 사이트 설명으로 폴백 */
  description?: string;
  /** 숨김 페이지 — 라우트는 next.config 308 로 막혀 있고 검색 색인에서도 제외한다 (사이드바·홈 링크는 별도 제거) */
  hidden?: boolean;
  /** 문서 흐름 밖 페이지 — 이전/다음 카드를 그리지 않고, 다른 페이지의 이전/다음 이웃에서도 건너뛴다 (이용약관) */
  standalone?: boolean;
}

export const SITE_TITLE = 'Polaris Design System';
export const SITE_DESCRIPTION = '폴라리스 서비스 전반의 컴포넌트 스펙을 정의한 디자인 명세 문서';

export const PAGES: PageMeta[] = [
  // Getting started 3장은 제목도 영문(2026-09-18) — 홈 H1 은 SITE_TITLE 이고 이 title 은 <title>·이전/다음 라벨
  { path: '/', title: 'Introduction', description: SITE_DESCRIPTION },

  { path: '/changelog', title: 'Changelog', description: '패키지 버전별로 추가·변경·수정된 것' },

  { path: '/brand/logo', title: 'Logo', description: '로고 다운로드와 사용 기준' },

  { path: '/foundation', title: 'Foundation', description: '색·글자·간격처럼 모든 컴포넌트가 딛고 서는 기본 규칙' },
  { path: '/foundation/colors', title: 'Color', description: '역할 토큰·포맷·AI 색·Primitive 팔레트' },
  { path: '/foundation/typography', title: 'Typography', description: '글꼴과 타입 스케일' },
  { path: '/foundation/writing', title: 'UX Writing', description: '문구 원칙 · 보이스와 톤 · 한국어 표기 규칙 · 제품 용어 사전' },
  { path: '/foundation/spacing', title: 'Spacing', description: '4px 기반 간격 스케일' },
  { path: '/foundation/grid', title: 'Grid', description: '그리드와 브레이크포인트' },
  { path: '/foundation/radius', title: 'Radius', description: '모서리 반경 토큰' },
  { path: '/foundation/elevation', title: 'Elevation', description: '그림자와 z-index 스케일' },
  { path: '/foundation/motion', title: 'Motion', description: 'duration·easing 토큰' },
  { path: '/foundation/iconography', title: 'Iconography', description: '아이콘 스타일과 그리드' },

  // 2026-09-18 섹션 분리로 다시 노출 — GNB `Component` 탭의 착지점이다(구 308 리다이렉트 제거)
  { path: '/components', title: 'Component', description: 'PDS 컴포넌트 모아보기' },
  { path: '/components/button', title: 'Button', description: '행동을 유도하거나 기능을 실행하는 버튼' },
  { path: '/components/icon-button', title: 'Icon Button', description: '레이블 없이 아이콘만 있는 버튼' },
  { path: '/components/tabs', title: 'Tabs', description: '같은 층위의 화면을 전환하는 탭' },
  { path: '/components/segment-control', title: 'Segment Control', description: '한 영역 안에서 보기를 전환' },
  { path: '/components/input', title: 'Input Field', description: '텍스트 입력 필드' },
  { path: '/components/toggle', title: 'Toggle', description: '켜짐/꺼짐 전환' },
  { path: '/components/checkbox', title: 'Checkbox', description: '여러 항목을 고르는 다중 선택' },
  { path: '/components/radio', title: 'Radio', description: '여러 항목 중 하나만 고르는 단일 선택' },
  { path: '/components/toast', title: 'Toast', description: '짧게 나타났다 사라지는 알림' },
  { path: '/components/popup', title: 'Popup', description: '집중이 필요한 확인·입력' },
  { path: '/components/tooltip', title: 'Tooltip', description: '보조 설명' },
  { path: '/components/loading', title: 'Loading', description: '처리 중임을 알리는 원형·막대·Skeleton 표시' },
  { path: '/components/context-menu', title: 'Context & Menu Item', description: '맥락 메뉴와 메뉴 항목' },
  { path: '/components/select', title: 'Select', description: '목록에서 하나를 고르는 드롭다운' },
  { path: '/components/table', title: 'Table', description: '표 형식 데이터' },
  { path: '/components/chip', title: 'Chip', description: '조건을 보여 주거나 여러 개를 고르는 칩' },
  { path: '/components/date-picker', title: 'Date Picker', description: '날짜 하나나 기간을 고르는 입력칸과 달력' },
  { path: '/components/file-upload', title: 'File Upload', description: '파일을 골라 올리는 칸과 고른 파일 목록' },
  { path: '/components/textarea', title: 'Textarea', description: '여러 줄 글을 받는 입력칸' },
  { path: '/components/form-field', title: 'Form Field', description: '제목·필수 표시·입력칸·도움말을 묶는 폼 항목 한 줄' },
  { path: '/components/page-header', title: 'Page Header', description: '화면 맨 위 제목·설명·버튼 영역' },
  { path: '/components/stack', title: 'Stack · Inline · Container', description: '간격과 폭을 이름으로 정하는 레이아웃 부품' },
  { path: '/components/badge', title: 'Badge', description: '역할 · 분류 · 새 기능을 보여 주는 읽기 전용 라벨 · 알약 배지' },
  { path: '/components/status-badge', title: 'Status Badge', description: '상태를 점 하나로 보여 주는 배지' },
  { path: '/components/list-row', title: 'List Row', description: '목록·설정 화면의 한 줄' },
  { path: '/components/card', title: 'Card', description: '정보 한 묶음을 담는 면' },
  { path: '/components/gnb', title: 'GNB', description: '화면 맨 위 한 줄(앱 이름·메뉴·도구)' },
  { path: '/components/lnb', title: 'LNB', description: '화면 왼쪽 세로 메뉴' },
  { path: '/components/action-bar', title: 'Action Bar', description: '폼·설정 화면 아래 버튼 줄' },

  // 2026-10-29 신설 — 화면 템플릿(목록 · 상세 · 미리보기는 src/templates/templates.data.ts 를 함께 읽는다)
  { path: '/templates', title: 'Templates', description: 'PDS 컴포넌트로 짠 화면 한 장. 골라서 내용만 바꿔 쓰는 템플릿' },
  { path: '/templates/list', title: '목록 · 표', description: '상태 탭과 검색 줄이 붙은 표 화면' },
  { path: '/templates/form', title: '입력 폼', description: '칸을 채워 한 번에 보내는 신청 · 등록 화면' },
  { path: '/templates/detail', title: '상세', description: '한 건을 자세히 보고 처리하는 화면' },
  { path: '/templates/settings', title: '설정', description: '바꾸면 바로 적용되는 설정 화면' },
  { path: '/templates/library', title: '문서 보관함', description: '종류 탭과 파일 카드가 깔린 보관함 화면' },
  { path: '/templates/dashboard', title: '대시보드', description: '숫자 · 목록 · 파일 카드를 모은 첫 화면' },
  { path: '/templates/result', title: '완료 · 오류', description: '신청 완료 · 권한 없음 · 페이지 없음 · 점검 중 화면' },
  { path: '/templates/landing', title: '랜딩', description: '서비스를 소개하고 시작하게 하는 첫 페이지' },
  { path: '/templates/board', title: '게시판', description: '공지 · 글 목록과 글 읽기 화면' },
  { path: '/templates/footer', title: '푸터', description: '회사 정보와 링크를 모은 화면 맨 아래' },

  { path: '/ai', title: 'Skill 파일', description: 'PDS 스킬 파일 다운로드와 AI 툴 설치 안내' },
  // 킷 전용(PAX 동봉본엔 없음) — 사이드바 항목은 nav.ts 가 IS_EMBED 로 뺀다. 공개 서버(IS_HOSTED)는 업로드 없는 MCP 연결 안내
  IS_HOSTED
    ? { path: '/kit', title: HOSTED_KIT_TITLE, description: HOSTED_KIT_DESCRIPTION }
    : { path: '/kit', title: '내 디자인 시스템', description: 'DESIGN.md 를 올려 가이드 페이지를 만들고 AI 에 MCP 로 연결' },
  { path: '/terms', title: 'Terms of Use', description: 'PDS 이용 조건. 코드·문서는 Apache-2.0, 브랜드 자산은 별도 라이선스', standalone: true },
];

const BY_PATH = new Map(PAGES.map((p) => [p.path, p]));

export function pageMeta(path: string): PageMeta | undefined {
  return BY_PATH.get(path);
}
