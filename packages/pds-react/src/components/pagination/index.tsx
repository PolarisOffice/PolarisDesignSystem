'use client';

import { useState } from 'react';

import { color, font, radius } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { ChevronLeftIcon, ChevronRightIcon } from '../../icons/index.js';
import { IconButton } from '../icon-button/index.js';
import { Select } from '../select/index.js';
import { Tooltip } from '../tooltip/index.js';
import { useMedia } from '../table/cell.js';

import type { PaginationProps } from './types.js';

/**
 * 표 아래 한 줄 — 건수 + 페이지 크기 + 이전 · 번호 줄 · 다음.
 *
 * 번호 줄은 처음 · 끝 번호와 지금 주변만 보이고 나머지는 '…' 로 접는다(2026-11-03 — 이전/다음만
 * 있어 100쪽으로 가려면 99번 눌러야 했다). 칸 수가 페이지에 따라 바뀌지 않게 고정해서
 * 넘길 때 화살표가 옮겨 다니지 않는다. 지금 주변은 화면 폭에 따라 768 이상 2칸 · 480~767 1칸 · 479 이하 0칸
 * (2026-11-16 피드백 — 1칸이면 100쪽 중 47쪽에서 번호로 갈 수 있는 곳이 46 · 48 뿐이었다).
 *
 * 디자인 견본이 아직 없다 — Select sm·IconButton 32 를 그대로 조합한다(한 줄 높이 32 로 맞춘다).
 * page 가 범위를 벗어나도(필터로 total 이 줄어든 직후 등) 화면은 범위 안으로 맞춰 그린다.
 * 실제 page 를 되돌리는 것은 쓰는 쪽 몫이다.
 */
const GAP = 12;
const NAV_GAP = 4;
/**
 * 선택 상자 폭 — 메뉴가 트리거 폭으로 열리므로 내용 맞춤이면 '10개씩' 을 고른 상태에서
 * '100개씩' 항목이 좁아진다. 네 자리('1000개씩')까지 메뉴에 들어가는 고정 폭.
 */
const SIZE_SELECT_WIDTH = 112;

/**
 * 번호 줄 — 숫자와 '…'. 칸 수는 항상 min(pageCount, 2*siblings+5) 로 고정한다.
 * 예(100쪽, siblings 1): 1 2 3 4 5 … 100 / 1 … 46 47 48 … 100 / 1 … 96 97 98 99 100
 */
export function pageItems(current: number, pageCount: number, siblings: number): (number | '…')[] {
  const slots = siblings * 2 + 5;
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (pageCount <= slots) return range(1, pageCount);
  const edge = siblings * 2 + 3;
  if (current <= edge - siblings) return [...range(1, edge), '…', pageCount];
  if (current >= pageCount - edge + siblings + 1) return [1, '…', ...range(pageCount - edge + 1, pageCount)];
  return [1, '…', ...range(current - siblings, current + siblings), '…', pageCount];
}

function PageButton({ n, active, onClick }: { n: number; active: boolean; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      aria-label={`${n}페이지`}
      aria-current={active ? 'page' : undefined}
      onClick={active ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        boxSizing: 'border-box',
        minWidth: 32,
        height: 32,
        padding: '0 6px',
        border: 'none',
        borderRadius: radius.sm,
        background: active ? color.fillNormal : hover ? color.interactionHover : 'transparent',
        fontFamily: font.family,
        fontSize: font.body3Size,
        fontWeight: active ? 700 : 400,
        fontVariantNumeric: 'tabular-nums',
        color: active ? color.accentNormal : color.labelNeutral,
        cursor: active ? 'default' : 'pointer',
        transition: 'background-color 120ms ease-out',
      }}
    >
      {n}
    </button>
  );
}

function PaginationBase({
  page,
  pageSize,
  total,
  onPageChange,
  pageSizeOptions,
  onPageSizeChange,
  className,
}: PaginationProps) {
  const size = Math.max(1, pageSize);
  const pageCount = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, page), pageCount);
  const from = (current - 1) * size + 1;
  const to = Math.min(current * size, total);

  const narrow = useMedia('(max-width: 479px)');
  const wide = useMedia('(min-width: 768px)');
  const items = pageItems(current, pageCount, narrow ? 0 : wide ? 2 : 1);

  const prevDisabled = current <= 1;
  const nextDisabled = current >= pageCount;

  return (
    <nav aria-label="페이지 이동" className={className} style={{ display: 'flex', alignItems: 'center', gap: GAP, flexWrap: 'wrap' }}>
      <span
        aria-live="polite"
        style={{
          fontFamily: font.family,
          fontSize: font.body3Size,
          lineHeight: 1.5,
          color: color.labelAlternative,
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
        }}
      >
        {total > 0 ? `${total}건 중 ${from}–${to}` : '0건'}
      </span>

      {pageSizeOptions && onPageSizeChange && (
        <Select
          size="sm"
          width={SIZE_SELECT_WIDTH}
          value={String(pageSize)}
          // 선택지에 없는 pageSize 가 와도 'TitleText' 자리표시 대신 현재 값을 보인다
          placeholder={`${pageSize}개씩`}
          options={pageSizeOptions.map((n) => ({ value: String(n), label: `${n}개씩` }))}
          onChange={(v) => onPageSizeChange(Number(v))}
        />
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: NAV_GAP, marginLeft: 'auto' }}>
        <Tooltip content="이전 페이지">
          <IconButton
            size={32}
            icon={<ChevronLeftIcon />}
            aria-label="이전 페이지"
            disabled={prevDisabled}
            onClick={() => onPageChange(current - 1)}
          />
        </Tooltip>
        {items.map((it, i) =>
          it === '…' ? (
            <span
              key={`gap${i}`}
              aria-hidden="true"
              style={{ minWidth: 20, textAlign: 'center', fontFamily: font.family, fontSize: font.body3Size, color: color.labelAssistive }}
            >
              …
            </span>
          ) : (
            <PageButton key={it} n={it} active={it === current} onClick={() => onPageChange(it)} />
          ),
        )}
        <Tooltip content="다음 페이지">
          <IconButton
            size={32}
            icon={<ChevronRightIcon />}
            aria-label="다음 페이지"
            disabled={nextDisabled}
            onClick={() => onPageChange(current + 1)}
          />
        </Tooltip>
      </div>
    </nav>
  );
}

export const Pagination = withSupported(PaginationBase, { acceptsChildren: false });
