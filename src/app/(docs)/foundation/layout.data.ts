/**
 * 화면 조합 — 2026-10-26 B안 결정(docs/analysis/pds-quality-analysis.md §8, 디자인팀 검토 완료).
 *
 * 이 파일이 정본이다. pds.md 원칙 절의 '화면 조합' 이 여기서 생성된다(scripts/generate-pds-design-md.mjs) —
 * AI 가 '반드시 따름' 으로 읽는 자리라 필드 이름·문구를 바꾸면 AI 규칙이 바뀐다.
 * 2026-10-29: 사이트의 Layout 페이지는 없앴다(줄글이라 읽기 어렵고 템플릿과 겹쳤다). 사람이 보는 자리는
 * Typography · Spacing · Grid 의 자리별 표와 각 컴포넌트 문서(화면 틀은 GNB · LNB)다. 피그마 Foundation 의
 * Spacing·Grid 가이드에도 같은 값이 있다 — 값을 바꾸면 피그마도 같은 날 맞춘다.
 * 값은 PAX 서비스 화면 규칙(docs/design/design-rules.md)을 PDS 스케일·굵기(400·500·700)에 맞춘 것.
 */

export const LAYOUT_ROLES = [
  { role: '페이지 제목', value: '24 · Bold', token: 'typography-heading2', component: 'PageHeader level="page"' },
  { role: '섹션 제목', value: '20 · Bold', token: 'typography-heading3', component: 'PageHeader level="section"' },
  { role: '카드 제목', value: '14 · Bold', token: 'typography-body2', component: 'Card title' },
  { role: '앱 본문 · 컨트롤', value: '14', token: 'typography-body2', component: '' },
  { role: '읽는 글(문서형 본문)', value: '16', token: 'typography-body1', component: '' },
  { role: '라벨 ↔ 설명', value: '4', token: 'spacing-3xs', component: 'Stack gap="3xs"' },
  { role: '아이콘 ↔ 글자 · 버튼 사이', value: '8', token: 'spacing-2xs', component: 'Inline gap="2xs"' },
  { role: '폼 항목 사이', value: '16', token: 'spacing-sm', component: 'Stack gap="sm"' },
  { role: '카드 · 표 블록 사이', value: '24', token: 'spacing-lg', component: 'Stack gap="lg"' },
  { role: '페이지 큰 구역 사이', value: '48', token: 'spacing-3xl', component: 'Stack gap="3xl"' },
] as const;

export const CONTAINER_WIDTHS = [
  { size: 'sm', width: '720px', use: '폼 · 문서(읽는 글)' },
  { size: 'md', width: '960px', use: '일반 화면 (기본)' },
  { size: 'lg', width: '1200px', use: '표 · 대시보드' },
  { size: 'full', width: '제한 없음', use: '편집기처럼 화면 전체를 쓰는 곳' },
  { size: 'aside', width: '1064px', use: '본문 옆에 신청 요약·결재선·도움말이 붙는 폼·상세. 본문(sm 과 같은 칸) + 옆 320 의 2열' },
] as const;

export const PAGE_MARGIN = '좌우 여백은 모바일 16 · 태블릿 이상 24 예요(Grid 와 같아요). Container 가 화면 폭에 맞춰 잇습니다.';

export const LAYOUT_RULES = [
  '앱 화면은 AppShell 로 틀을 잡아요. 메뉴가 5개 이하면 Gnb items 로 가운데에 두고(틀 1), 6개 이상이거나 묶음이 있으면 Gnb 메뉴를 비우고 Lnb 에 둬요(틀 2). GNB · LNB 를 직접 그리지 않아요.',
  '화면 맨 위에는 PageHeader 를 하나 둬요. 제목·설명·버튼 자리가 화면마다 같아져요.',
  '주요(primary) 버튼은 화면에 하나만 둬요. 나머지는 default·ghost 로 위계를 낮춰요.',
  '배경은 단색으로 둬요. 그라데이션이나 색 섞기(color-mix)로 새 색을 만들지 않아요.',
  '강조색(accent)은 한 화면에 한 곳만 써요.',
  '저장 버튼으로 한꺼번에 보내는 정보(신청서·프로필)는 FormField 로 감싸요. 제목·도움말·오류 문구 자리와 간격이 같아져요.',
  '바꾸면 바로 적용되는 설정(테마·언어·알림)은 FormField 가 아니라 ListRow 로 그려요. 왼쪽에 제목·설명, 오른쪽에 Toggle·Select·Segment Control 을 두고 저장 버튼을 두지 않아요.',
  '신청 요약·결재선·도움말처럼 본문 옆에 붙는 내용이 있으면 Container 의 aside 로 옆 영역(320)을 둬요. 옆에 둘 내용이 없으면 만들지 않아요.',
  '페이지 폭은 Container 로, 간격은 Stack·Inline 의 gap 토큰 이름으로만 정해요. 임의 px 를 쓰지 않아요.',
  '한 줄에 놓는 Button · InputField · Select · SegmentControl 은 높이를 맞춰요. 넷 다 기본이 40 이라 데스크톱 화면은 크기를 따로 안 줘도 맞아요. 표 툴바 · 설정 행은 32(Button size={32} · 나머지 size="sm"), 큰 폼 · 모바일은 48(size={48} · size="lg")로 같은 줄을 한꺼번에 바꿔요.',
  '목록·표 화면은 빈 상태·불러오는 중·오류 화면도 함께 만들어요.',
  '목록·표 위에서 상태로 범위를 나눌 때(전체 24 · 활성 18)는 Tabs variant="secondary" size="small" 에 count 를 붙여 PageHeader 아래, 표 바로 위에 둬요. Segment Pill 로 만들지 않아요.',
  '저장해서 보내는 폼의 저장·취소 버튼은 ActionBar 에 둬요. Container 안 본문 끝에 두면 버튼 끝이 본문 끝과 맞아요. 긴 화면은 sticky 로 아래에 붙여요.',
  '목록·설정 항목은 ListRow 를 카드 안에 쌓아요. 상태는 StatusBadge 로 보여 주고 글자를 상태색으로 칠하지 않아요.',
] as const;

export const LAYOUT_ORDER = [
  { title: '화면 틀', desc: 'AppShell 에 Gnb 를 두고, 메뉴가 6개 이상이거나 묶음이 있으면 Lnb 를 더한다(960 이하는 햄버거 서랍)' },
  { title: '폭 정하기', desc: 'Container 로 화면 성격에 맞는 폭(sm·md·lg)을 고른다. 본문 옆에 요약·결재선이 붙으면 aside 로 옆 영역을 둔다' },
  { title: '제목 영역', desc: '맨 위에 PageHeader(level="page") 하나. 주요 버튼은 오른쪽에 하나' },
  { title: '블록 쌓기', desc: 'Stack gap="lg" 로 카드·표 같은 블록을 쌓는다. 큰 구역 사이는 gap="3xl"' },
  { title: '블록 안', desc: '저장해서 보내는 폼은 FormField 를 Stack gap="sm" 로, 바로 적용되는 설정과 목록은 ListRow 를 카드 안에, 버튼 줄은 Inline gap="2xs" 로 놓는다' },
  { title: '버튼 줄', desc: '저장해서 보내는 폼의 저장·취소는 맨 아래 ActionBar 에 둔다. 바로 적용되는 설정만 있는 화면에는 두지 않는다' },
] as const;
