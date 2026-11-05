'use client';

import { Children, cloneElement, isValidElement } from 'react';

import { ChevronLeftIcon } from '../../icons/index.js';
import { Button } from '../../components/button/index.js';
import { Card } from '../../components/card/index.js';
import { ListRow } from '../../components/list-row/index.js';
import { PageHeader } from '../../components/page-header/index.js';
import { Pagination } from '../../components/pagination/index.js';
import { Inline, Stack } from '../../components/stack/index.js';
import { StatusBadge } from '../../components/status-badge/index.js';
import { EmptyBlock } from '../empty.js';
import { Rows, TemplatePage } from '../page.js';
import { TabsAndSearch } from '../toolbar.js';

import type { CSSProperties, ReactNode } from 'react';
import type { PaginationProps } from '../../components/pagination/types.js';
import type { TemplateEmpty } from '../empty.js';
import type { TemplateHeaderProps, TemplateRow, TemplateSearch, TemplateTab } from '../types.js';

const muted: CSSProperties = { color: 'var(--color-label-alternative)' };
/** 테두리 상자 — 행 사이 선 없음 */
const box: CSSProperties = { padding: '8px 0', border: '1px solid var(--color-line-neutral)', borderRadius: 'var(--radius-md)' };
const divided: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', paddingTop: 'var(--spacing-xl)', borderTop: '1px solid var(--color-line-neutral)' };

export interface BoardPost {
  id: string;
  title: ReactNode;
  /** 맨 위 고정 + "필독" 배지 */
  pinned?: boolean;
  /** 제목 옆 댓글 수(0 이면 안 보임) */
  comments?: number;
  /** 아래 한 줄. 예: "인사팀 · 10월 27일 · 조회 508" */
  meta?: ReactNode;
  onClick?: () => void;
  href?: string;
}

/**
 * 게시판(글 목록) 템플릿 — 공지 · 자료실처럼 글이 쌓이는 화면. 머리 → 분류 탭 · 검색 줄 → 글 줄 카드 → 페이지 이동.
 * 글 읽기는 BoardPostTemplate, 글쓰기는 FormTemplate. 필독을 맨 위로 올리는 정렬은 앱이 한다.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface BoardTemplateProps extends TemplateHeaderProps {
  tabs?: TemplateTab[];
  tab?: string;
  onTabChange?: (value: string) => void;
  search?: TemplateSearch;
  /** 검색 줄 오른쪽(정렬 Select size="sm") */
  toolbarEnd?: ReactNode;
  posts: BoardPost[];
  empty?: TemplateEmpty;
  pagination?: PaginationProps;
}

export function BoardTemplate({ title, description, actions, moreActions, tabs, tab, onTabChange, search, toolbarEnd, posts, empty, pagination }: BoardTemplateProps) {
  return (
    <TemplatePage>
      <PageHeader title={title} description={description} actions={actions} moreActions={moreActions} />
      <TabsAndSearch tabs={tabs} tab={tab} onTabChange={onTabChange} search={search} end={toolbarEnd} />
      <Stack gap="xs">
        {posts.length ? (
          <Card flush>
            {posts.map((p, i) => (
              <ListRow
                key={p.id}
                title={
                  // 댓글 수는 회색 — 강조색은 화면에 한 곳(글쓰기 버튼)
                  <Inline as="span" gap="2xs" align="center">
                    {p.pinned && <StatusBadge tone="warning">필독</StatusBadge>}
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{p.title}</span>
                    {!!p.comments && <span style={{ ...muted, fontSize: 13 }} aria-label={`댓글 ${p.comments}개`}>{p.comments}</span>}
                  </Inline>
                }
                description={p.meta}
                onClick={p.onClick}
                href={p.href}
                // 마지막 줄은 borderBottom 키 자체를 넣지 않는다 — undefined 를 넣으면 React 가 그 속성을 비워 ListRow(button)의 border: none 이 풀린다
                style={{ paddingInline: 20, ...(i < posts.length - 1 ? { borderBottom: '1px solid var(--color-line-neutral)' } : null) }}
              />
            ))}
          </Card>
        ) : (
          <EmptyBlock {...(empty ?? { title: '글이 없어요' })} />
        )}
        {pagination && posts.length > 0 && <Pagination {...pagination} />}
      </Stack>
    </TemplatePage>
  );
}

export interface BoardComment {
  who: string;
  when: ReactNode;
  text: ReactNode;
}

/**
 * 글 읽기 템플릿 — 본문 폭 720, 읽는 글 16 · 줄 간격 1.7.
 * [목록으로] → 제목(+필독 · 정보 한 줄) → 본문(구분선 아래) → 정보 줄 · 첨부 → 댓글 → 이전/다음 글.
 * 화면 틀(GNB · LNB)은 들어 있지 않다 — AppShell 안에 넣어 쓴다.
 */
export interface BoardPostTemplateProps {
  title: ReactNode;
  pinned?: boolean;
  /** 예: "시스템 · 운영팀 · 10월 28일 · 조회 312" */
  meta?: ReactNode;
  onBack?: () => void;
  /** 기본 "목록으로" */
  backLabel?: ReactNode;
  /** 본문 문단들 — <p> 를 차례로. 글자 16 · 줄 1.7 · 문단 사이 20 은 템플릿이 주고, <p> 의 브라우저 기본 여백은 템플릿이 없앤다 */
  children: ReactNode;
  /** 본문 아래 정보 줄(점검 시간 · 문의 등) */
  info?: TemplateRow[];
  /** 첨부 줄 — trailing 에 내려받기 IconButton */
  attachments?: TemplateRow[];
  comments?: { items: BoardComment[]; form?: ReactNode };
  prev?: { title: ReactNode; onClick?: () => void };
  next?: { title: ReactNode; onClick?: () => void };
}

export function BoardPostTemplate({ title, pinned, meta, onBack, backLabel = '목록으로', children, info, attachments, comments, prev, next }: BoardPostTemplateProps) {
  // <p> 기본 여백(위아래 1em)이 문단 사이 간격(20)에 더해지지 않게 — tokens.css 에는 초기화가 없다
  const body = Children.map(children, (c) =>
    isValidElement<{ style?: CSSProperties }>(c) && c.type === 'p' ? cloneElement(c, { style: { margin: 0, ...c.props.style } }) : c,
  );
  return (
    <TemplatePage size="sm" gap="xl">
      {onBack && (
        <div>
          <Button variant="blackGhost" size={32} leftIcon={<ChevronLeftIcon size={18} />} onClick={onBack}>
            {backLabel}
          </Button>
        </div>
      )}
      <PageHeader
        title={title}
        description={
          pinned || meta ? (
            <Inline as="span" gap="2xs" align="center">
              {pinned && <StatusBadge tone="warning">필독</StatusBadge>}
              {meta && <span>{meta}</span>}
            </Inline>
          ) : undefined
        }
      />
      <div style={{ ...divided, fontSize: 16, lineHeight: 1.7, color: 'var(--color-label-neutral)' }}>
        {body}
        {info && info.length > 0 && <div style={box}><Rows rows={info} /></div>}
        {attachments && attachments.length > 0 && <div style={{ ...box, padding: 0 }}><Rows rows={attachments} /></div>}
      </div>
      {comments && (
        <div style={divided}>
          <PageHeader level="section" as="h2" title={`댓글 ${comments.items.length}`} />
          {comments.items.map((c, i) => (
            <Inline key={i} gap="xs" align="start">
              <span aria-hidden style={{ display: 'grid', placeItems: 'center', flex: 'none', width: 32, height: 32, borderRadius: '50%', background: 'var(--color-fill-normal)', fontSize: 13, color: 'var(--color-label-neutral)' }}>
                {c.who[0]}
              </span>
              <Stack gap="3xs">
                <span style={{ fontSize: 14 }}>
                  <strong style={{ fontWeight: 500 }}>{c.who}</strong> <span style={{ ...muted, fontSize: 13 }}>{c.when}</span>
                </span>
                <span style={{ fontSize: 14, color: 'var(--color-label-neutral)' }}>{c.text}</span>
              </Stack>
            </Inline>
          ))}
          {comments.form}
        </div>
      )}
      {(prev || next) && (
        <div style={box}>
          {prev && <ListRow title="이전 글" trailing={prev.title} onClick={prev.onClick} />}
          {next && <ListRow title="다음 글" trailing={next.title} onClick={next.onClick} />}
        </div>
      )}
    </TemplatePage>
  );
}
