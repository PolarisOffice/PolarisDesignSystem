'use client';

import { spacing } from '../../tokens.js';
import { withSupported } from '../../supported.js';

import type { ContainerProps, ContainerSize, InlineJustify, InlineProps, StackAlign, StackProps } from './types.js';

/**
 * 레이아웃 부품(2026-10-26 신설, 코드 전용 — 피그마는 오토 레이아웃이 같은 역할).
 * 간격·폭을 **이름으로만** 받아 화면마다 값이 흩어지지 않게 한다. 값의 근거는 Foundation → Layout.
 */
const ALIGN: Record<StackAlign, string> = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' };
const JUSTIFY: Record<InlineJustify, string> = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' };
const WIDTH: Record<ContainerSize, string> = { sm: '720px', md: '960px', lg: '1200px', full: 'none' };
/** aside 2열 — 본문(sm 과 같은 칸) + 사이 24 + 옆 320. 최대 폭에 좌우 여백이 들어 있는 것도 size 와 같다 */
const ASIDE_WIDTH = 320;
const WITH_ASIDE_MAX = `${720 + 24 + ASIDE_WIDTH}px`;
/** 본문이 이보다 좁아지면 옆 영역이 아래로 내려간다(본문 480 + 사이 24 + 옆 320 이 한 줄에 들어갈 때만 2열) */
const MAIN_MIN = 480;

function StackBase({ gap = 'sm', align = 'stretch', as: Tag = 'div', className, style, children }: StackProps) {
  return (
    <Tag
      className={className}
      style={{ display: 'flex', flexDirection: 'column', gap: spacing[gap] ?? spacing.sm, alignItems: ALIGN[align], margin: 0, padding: 0, ...style }}
    >
      {children}
    </Tag>
  );
}

function InlineBase({ gap = '2xs', align = 'center', justify = 'start', wrap = true, as: Tag = 'div', className, style, children }: InlineProps) {
  return (
    <Tag
      className={className}
      style={{
        display: 'flex',
        flexWrap: wrap ? 'wrap' : 'nowrap',
        gap: spacing[gap] ?? spacing['2xs'],
        alignItems: ALIGN[align],
        justifyContent: JUSTIFY[justify],
        margin: 0,
        padding: 0,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

function ContainerBase({ size = 'md', aside, as: Tag = 'div', className, style, children }: ContainerProps) {
  const withAside = aside != null && aside !== false;
  return (
    <Tag
      className={className}
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: withAside ? WITH_ASIDE_MAX : (WIDTH[size] ?? WIDTH.md),
        marginInline: 'auto',
        // Grid 의 좌우 여백 — 모바일 16 · 태블릿 이상 24 를 화면 폭에 따라 잇는다
        paddingInline: `clamp(${spacing.sm}, 4vw, ${spacing.lg})`,
        // 2열은 미디어 쿼리 없이 flex 줄바꿈으로 — 남는 폭은 본문이 거의 다 갖고(999:1), 한 줄에 안 들어가면
        // 옆 영역이 다음 줄로 내려가 폭을 채운다. 서버 컴포넌트에서도 그대로 동작한다
        ...(withAside && { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: spacing.lg }),
        ...style,
      }}
    >
      {withAside ? (
        <>
          <div style={{ flex: `999 1 ${MAIN_MIN}px`, minWidth: 0 }}>{children}</div>
          <aside style={{ flex: `1 1 ${ASIDE_WIDTH}px`, minWidth: 0 }}>{aside}</aside>
        </>
      ) : (
        children
      )}
    </Tag>
  );
}

export const Stack = withSupported(StackBase, {});
export const Inline = withSupported(InlineBase, {});
export const Container = withSupported(ContainerBase, { size: Object.keys(WIDTH) });
