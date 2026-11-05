'use client';

import { useMemo, useState } from 'react';
import {
  AppShell,
  Badge,
  Button,
  DownloadIcon,
  FilterIcon,
  Gnb,
  IconButton,
  ListTemplate,
  Lnb,
  SearchIcon,
  Select,
  Stack,
  StatusBadge,
  TableEmpty,
  UserIcon,
  type TableColumn,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 목록 · 표
 * 같은 종류가 여러 건 쌓이는 화면 — 상태 탭으로 범위를 나누고, 검색 · 필터로 좁혀서 고른다.
 * 화면 틀 2(GNB + 왼쪽 LNB)는 앱의 AppShell, 본문은 패키지 ListTemplate. 데이터는 지어낸 견본이다. 실제 앱에서는 ROWS 를 서버 응답으로 바꾼다.
 */

type Status = 'active' | 'invited' | 'inactive';
type Row = { id: string; name: string; email: string; team: string; role: string; status: Status; lastSeen: string };

const ROWS: Row[] = [
  { id: '1', name: '김하늘', email: 'sky@polaris.com', team: '디자인', role: '관리자', status: 'active', lastSeen: '2026.10.29' },
  { id: '2', name: '이도윤', email: 'doyun@polaris.com', team: '개발', role: '편집자', status: 'invited', lastSeen: '-' },
  { id: '3', name: '박서연', email: 'seoyeon@polaris.com', team: '기획', role: '뷰어', status: 'active', lastSeen: '2026.10.28' },
  { id: '4', name: '최민준', email: 'minjun@polaris.com', team: '개발', role: '편집자', status: 'active', lastSeen: '2026.10.27' },
  { id: '5', name: '정예린', email: 'yerin@polaris.com', team: '디자인', role: '편집자', status: 'inactive', lastSeen: '2026.09.02' },
  { id: '6', name: '한지우', email: 'jiwoo@polaris.com', team: '영업', role: '뷰어', status: 'active', lastSeen: '2026.10.29' },
];

const STATUS_LABEL: Record<Status, string> = { active: '활성', invited: '초대 대기', inactive: '비활성' };
const STATUS_TONE = { active: 'success', invited: 'neutral', inactive: 'neutral' } as const;
const TEAM_OPTIONS = ['전체 팀', '디자인', '개발', '기획', '영업'].map((t, i) => ({ value: i ? t : 'all', label: t }));

const COLUMNS: TableColumn<Row>[] = [
  { id: 'name', header: '이름', align: 'left', render: (r) => <Stack gap="3xs"><span>{r.name}</span><span style={{ color: 'var(--color-label-alternative)' }}>{r.email}</span></Stack> },
  { key: 'team', header: '팀' },
  { id: 'role', header: '역할', render: (r) => <Badge size="sm">{r.role}</Badge> },
  { id: 'status', header: '상태', render: (r) => <StatusBadge tone={STATUS_TONE[r.status]}>{STATUS_LABEL[r.status]}</StatusBadge> },
  { key: 'lastSeen', header: '마지막 접속', numeric: true },
];

export type ListTemplateState = 'ready' | 'empty' | 'loading' | 'error';

export default function ListScreen({ state = 'ready' }: { state?: ListTemplateState }) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState('all');
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const source = state === 'ready' ? ROWS : [];
  const count = (s?: Status) => source.filter((r) => !s || r.status === s).length;
  const rows = useMemo(
    () =>
      source.filter(
        (r) =>
          (tab === 'all' || r.status === tab) &&
          (team === 'all' || r.team === team) &&
          (!query || r.name.includes(query) || r.email.includes(query)),
      ),
    [source, tab, team, query],
  );

  const empty =
    state === 'error' ? (
      <TableEmpty title="목록을 불러오지 못했어요" description="잠시 후 다시 시도해 주세요." action={<Button variant="default" size={32}>다시 불러오기</Button>} />
    ) : source.length === 0 ? (
      <TableEmpty title="아직 구성원이 없어요" description="함께 일할 사람을 초대해 보세요." action={<Button size={32}>구성원 초대</Button>} />
    ) : (
      <TableEmpty title="찾는 구성원이 없어요" description="검색어나 필터를 바꿔 보세요." />
    );

  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>업무 지원</span>}
          actions={
            <>
              <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
            </>
          }
        />
      }
      lnb={
        <Lnb
          sections={[
            { label: '업무', items: [{ label: '대시보드', href: '#' }, { label: '신청 내역', href: '#' }, { label: '결재함', href: '#' }] },
            { label: '관리', items: [{ label: '구성원', href: '#', active: true }, { label: '팀', href: '#' }, { label: '권한', href: '#' }, { label: '설정', href: '#' }] },
          ]}
        />
      }
    >
      {/* 화면 틀(AppShell)은 앱에 한 번, 본문은 ListTemplate — 바꾸는 건 아래 값들뿐 */}
      <ListTemplate
        title="구성원"
        description="이 워크스페이스에 들어온 사람들이에요."
        actions={<Button>구성원 초대</Button>}
        moreActions={[{ label: '내보내기', icon: <DownloadIcon size={18} /> }]}
        tabs={[
          { value: 'all', label: '전체', count: count() },
          { value: 'active', label: '활성', count: count('active') },
          { value: 'invited', label: '초대 대기', count: count('invited') },
          { value: 'inactive', label: '비활성', count: count('inactive') },
        ]}
        tab={tab}
        onTabChange={(v) => { setTab(v); setPage(1); }}
        search={{ value: query, onChange: setQuery, placeholder: '이름 · 이메일 검색' }}
        filters={<Select size="sm" width={128} options={TEAM_OPTIONS} value={team} onChange={setTeam} />}
        toolbarEnd={<Button variant="default" size={32} leftIcon={<FilterIcon size={16} />}>필터</Button>}
        columns={COLUMNS}
        rows={rows}
        rowKey={(r) => r.id}
        loading={state === 'loading'}
        emptyState={empty}
        selectedKeys={selected}
        onSelectedKeysChange={setSelected}
        selectionActions={<Button variant="default" size={24}>역할 바꾸기</Button>}
        pagination={{ page, pageSize: 20, total: rows.length, onPageChange: setPage }}
      />
    </AppShell>
  );
}
