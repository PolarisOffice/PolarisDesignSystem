'use client';

import { useMemo, useState } from 'react';
import {
  AppShell,
  BoardPostTemplate,
  BoardTemplate,
  Button,
  DownloadIcon,
  Gnb,
  IconButton,
  InputField,
  Lnb,
  SearchIcon,
  Select,
  UserIcon,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 게시판
 * 글 목록(분류 탭 · 검색 · 필독 배지가 붙은 글 줄)과 글 읽기(본문 폭 720 · 첨부 · 댓글 · 이전/다음 글).
 * 글을 누르면 읽기로, [목록으로]면 다시 목록으로. 글쓰기는 입력 폼 템플릿을 그대로 쓴다.
 * 화면 틀 2(GNB + 왼쪽 LNB). 데이터는 지어낸 견본이다. 실제 앱에서는 POSTS 를 서버 응답으로 바꾼다.
 */

type Category = 'hr' | 'event' | 'system';
type Post = { id: string; pinned?: boolean; category: Category; title: string; by: string; date: string; views: number; comments: number };

const CATEGORY: Record<Category, string> = { hr: '인사', event: '행사', system: '시스템' };

const POSTS: Post[] = [
  { id: '1', pinned: true, category: 'system', title: '11월 시스템 점검 안내', by: '운영팀', date: '10월 28일', views: 312, comments: 4 },
  { id: '2', pinned: true, category: 'hr', title: '2027년 연차 사용 계획 제출 안내', by: '인사팀', date: '10월 27일', views: 508, comments: 12 },
  { id: '3', category: 'event', title: '사내 동호회 가을 모집', by: '총무팀', date: '10월 25일', views: 220, comments: 7 },
  { id: '4', category: 'system', title: '회의실 예약 방법이 바뀌었어요', by: '총무팀', date: '10월 23일', views: 186, comments: 2 },
  { id: '5', category: 'hr', title: '10월 우수 사원 발표', by: '인사팀', date: '10월 21일', views: 431, comments: 18 },
  { id: '6', category: 'system', title: '보안 교육 이수 기한 연장', by: '보안팀', date: '10월 18일', views: 275, comments: 0 },
];

const COMMENTS = [
  { who: '김하늘', when: '10월 28일 15:02', text: '점검 시간에 결재 올려 둔 건 그대로 남아 있나요?' },
  { who: '운영팀', when: '10월 28일 15:40', text: '네, 올려 둔 결재는 그대로 있고 점검이 끝나면 이어서 진행돼요.' },
];

const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'views', label: '조회순' },
];


export type BoardTemplateState = 'list' | 'read';

export default function BoardScreen({ state = 'list' }: { state?: BoardTemplateState }) {
  const [openId, setOpenId] = useState<string | null>(state === 'read' ? '1' : null);
  const [tab, setTab] = useState<'all' | Category>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);

  const count = (c?: Category) => POSTS.filter((p) => !c || p.category === c).length;
  const posts = useMemo(() => {
    const list = POSTS.filter((p) => (tab === 'all' || p.category === tab) && (!query || p.title.includes(query)));
    // 필독은 늘 맨 위, 그 아래만 정렬
    return [...list].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || (sort === 'views' ? b.views - a.views : 0));
  }, [tab, query, sort]);

  const open = POSTS.find((p) => p.id === openId);
  const idx = open ? POSTS.indexOf(open) : -1;

  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>사내 게시판</span>}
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
            { label: '게시판', items: [{ label: '전체 글', href: '#' }, { label: '공지사항', href: '#', active: true }, { label: '자유 게시판', href: '#' }] },
            { label: '내 활동', items: [{ label: '내가 쓴 글', href: '#' }, { label: '댓글 단 글', href: '#' }, { label: '설정', href: '#' }] },
          ]}
        />
      }
    >
      {open ? (
        <BoardPostTemplate
          title={open.title}
          pinned={open.pinned}
          meta={`${CATEGORY[open.category]} · ${open.by} · ${open.date} · 조회 ${open.views}`}
          onBack={() => setOpenId(null)}
          info={[
            { title: '점검 시간', trailing: '11월 2일(일) 02:00 ~ 06:00' },
            { title: '멈추는 기능', trailing: '문서 저장 · 공유 · 결재' },
            { title: '문의', trailing: '운영팀 (내선 1234)' },
          ]}
          attachments={[
            { title: '점검 일정표.pdf', description: '120KB', trailing: <IconButton size={32} aria-label="점검 일정표.pdf 내려받기" icon={<DownloadIcon size={18} />} /> },
          ]}
          comments={{
            items: COMMENTS,
            form: (
              <div style={{ display: 'flex', gap: 'var(--spacing-2xs)' }}>
                <div style={{ flex: 1 }}>
                  <InputField fullWidth placeholder="댓글을 남겨 주세요" aria-label="댓글" />
                </div>
                <Button>등록</Button>
              </div>
            ),
          }}
          prev={idx > 0 ? { title: POSTS[idx - 1].title, onClick: () => setOpenId(POSTS[idx - 1].id) } : undefined}
          next={idx < POSTS.length - 1 ? { title: POSTS[idx + 1].title, onClick: () => setOpenId(POSTS[idx + 1].id) } : undefined}
        >
          <p>
            11월 2일(일) 새벽 2시부터 6시까지 4시간 동안 시스템 점검이 있어요. 이 시간에는 문서 저장과 공유, 결재가 잠시 멈춰요.
          </p>
          <p>
            점검 전에 작업 중인 문서를 저장해 주세요. 점검이 끝나면 따로 할 일 없이 그대로 이어서 쓸 수 있어요.
          </p>
        </BoardPostTemplate>
      ) : (
        <BoardTemplate
          title="공지사항"
          description="회사 소식과 꼭 알아야 할 안내를 모았어요."
          actions={<Button>글쓰기</Button>}
          tabs={[
            { value: 'all', label: '전체', count: count() },
            ...(Object.keys(CATEGORY) as Category[]).map((c) => ({ value: c, label: CATEGORY[c], count: count(c) })),
          ]}
          tab={tab}
          onTabChange={(v) => { setTab(v as 'all' | Category); setPage(1); }}
          search={{ value: query, onChange: setQuery, placeholder: '제목 · 내용 검색' }}
          toolbarEnd={<Select size="sm" width={120} options={SORT_OPTIONS} value={sort} onChange={setSort} />}
          posts={posts.map((p) => ({
            id: p.id,
            title: p.title,
            pinned: p.pinned,
            comments: p.comments,
            meta: `${p.by} · ${p.date} · 조회 ${p.views}`,
            onClick: () => setOpenId(p.id),
          }))}
          empty={{ title: '찾는 글이 없어요', description: '검색어나 분류를 바꿔 보세요.' }}
          pagination={{ page, pageSize: 20, total: posts.length, onPageChange: setPage }}
        />
      )}
    </AppShell>
  );
}
