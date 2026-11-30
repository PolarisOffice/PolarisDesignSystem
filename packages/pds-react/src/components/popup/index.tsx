'use client';

import { Children, Fragment, isValidElement, useEffect, useId } from 'react';

import { color, font, radius, shadow } from '../../tokens.js';
import { withSupported } from '../../supported.js';
import { CloseIcon } from '../../icons/index.js';
import { Checkbox } from '../checkbox/index.js';
import { IconButton } from '../icon-button/index.js';

import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import type { PopupProps } from './types.js';

/**
 * PDS docs/components/popup.md + Figma `Component/Feedback → Popup` 실측.
 * 여기 숫자는 전부 디자인에 있는 값이다 — 추정치를 섞지 않는다.
 *
 * 값의 출처: 치수·색은 디자인이 정본이다. 그림자는 md 의 elevation 표가
 * Overlay 티어(shadow-lg)로 적었지만 실제 디자인은 X/popover shadow 다.
 */
/*
 * Figma `Component/Feedback → Popup` 의 **Property=web** 변형 실측
 * (node 2674:812 OneButton / 2674:824 TwoButton).
 *
 * 모바일 변형(Property=mobile)과 폭·패딩·그림자는 같고 **푸터와 제목이 다르다** —
 * 모바일은 버튼이 전체폭을 균등 분할하며 높이 48/45, 웹은 내용폭 버튼을 우측에
 * 정렬하며 높이 32. 제목도 18px → 16px 이다. 모바일 변형은 추후 반영.
 */
/** 데스크톱 400, 좁은 화면은 좌우 16 을 남기고 채운다(375 화면이면 343) — 2026-11-04 C52, 구 343 */
const WIDTH = 400;
const PAD_TOP = 12;
const PAD_X = 16;
const PAD_BOTTOM = 16;
const HEADER_GAP = 24;
/** 제목 줄 위아래 — spacing-6(6). 한 줄이면 6 + 24 + 6 = 36, 여러 줄이면 그만큼 늘어난다(2026-11-26 C, 12월 배포) */
const TITLE_PAD_Y = 6;
/** 제목 ↔ X — spacing-xs(12) */
const TITLE_X_GAP = 12;
/** 제목 · 본문 좌우 — spacing-2xs(8). 버튼 개수와 상관없다(전엔 하나 4 · 0, 둘 8 · 4) */
const HEAD_PAD_X = 8;
/** 제목↔본문 */
const HEAD_GAP = 4;
/** 본문 아래 슬롯(content) 위 여백 — web spacing-2xs(8), 슬롯 안 항목 사이 spacing-sm(16) */
const CONTENT_PAD_TOP = 8;
const CONTENT_GAP = 16;
/** 버튼 — 웹은 ONE·TWO 동일(모바일은 48/45로 갈렸다). Button size=32 와 같은 값 */
const BTN_H = 32;
const BTN_RADIUS = 8;
const BTN_PAD_X = 10;
const BTN_FONT = 14;
const BTN_WEIGHT = 500;
const BTN_GAP = 8;
/** '다시 보지 않기' 묶음 ↔ 버튼 묶음 */
const FOOTER_GAP = 12;

/** 딤 — layer/overlay(검정 50%) 토큰 (2026-08-26 디자이너 확정) */
const DIM_COLOR = color.layerOverlay;
/** 팝업 그림자 — Elevation lg (동상) */
const POPOVER_SHADOW = shadow.lg;

const panel: CSSProperties = {
  boxSizing: 'border-box',
  width: WIDTH,
  maxWidth: 'calc(100vw - 32px)',
  display: 'flex',
  flexDirection: 'column',
  gap: HEADER_GAP,
  padding: `${PAD_TOP}px ${PAD_X}px ${PAD_BOTTOM}px`,
  background: color.backgroundBase,
  borderRadius: radius.lg,
  boxShadow: POPOVER_SHADOW,
  overflow: 'hidden',
};

const titleStyle: CSSProperties = {
  margin: 0,
  fontFamily: font.family,
  // 웹 변형은 Bold_700/Body1 (16px) — 모바일의 18px 과 다르다
  fontSize: font.body1Size,
  fontWeight: 700,
  lineHeight: 1.5,
  color: color.labelNormal,
  wordBreak: 'break-word',
};

const bodyStyle: CSSProperties = {
  margin: 0,
  fontFamily: font.family,
  fontSize: font.body2Size,
  fontWeight: 400,
  lineHeight: 1.5,
  color: color.labelNeutral,
  wordBreak: 'break-word',
};

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="닫기"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Figma close 칸 20 × 24 — 제목 첫 줄(24)과 높이가 같아 위쪽 정렬이면 첫 줄 가운데에 선다
        width: 20,
        height: 24,
        padding: 0,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: color.labelNormal,
        flexShrink: 0,
      }}
    >
      {/* Figma Icon 세트 close · Size=20 (2026-11-26 — 16 에서 키움) */}
      <CloseIcon size={20} aria-hidden="true" focusable="false" />
    </button>
  );
}

/**
 * 푸터의 실제 액션 개수.
 *
 * `<>{a}{b}</>` 는 `Children.count` 로 세면 1 이다(프래그먼트가 자식 하나) —
 * 그대로 쓰면 2버튼 팝업이 1버튼으로 판정돼 높이(45 vs 48)와 X 버튼 노출이
 * 둘 다 틀어진다. 최상위 프래그먼트는 벗겨 내고 센다.
 */
function countActions(footer: ReactNode): number {
  const top = Children.toArray(footer);
  if (top.length === 1 && isValidElement(top[0]) && top[0].type === Fragment) {
    return Children.count((top[0].props as { children?: ReactNode }).children);
  }
  return top.length;
}

/**
 * size="wide" — 입력칸이 3개 이상인 짧은 작업(업무 추가 · 송장 등록, 2026-11-02 HTML 시안 승인).
 * 딤 · 모서리 · 그림자는 기본 팝업과 같고 폭이 480 이다. 머리(제목 + X) · 본문(넘치면 본문만 스크롤) ·
 * 버튼 줄(위 구분선)로 나뉘어, 입력이 길어져도 제목과 버튼은 제자리에 있다.
 * 버튼 크기는 강제하지 않는다(기본 40) — 입력칸 높이 40 과 맞춘다.
 */
const WIDE_WIDTH = 480;

function WidePanel({ titleId, title, description, children, content, footer, onClose }: Pick<PopupProps, 'title' | 'description' | 'children' | 'content' | 'footer' | 'onClose'> & { titleId: string }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      style={{
        boxSizing: 'border-box',
        width: WIDE_WIDTH,
        maxWidth: 'calc(100vw - 32px)',
        maxHeight: 'calc(100dvh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        background: color.backgroundBase,
        borderRadius: radius.lg,
        boxShadow: POPOVER_SHADOW,
        overflow: 'hidden',
        fontFamily: font.family,
      }}
    >
      {/* 머리 16 · 16 · 8 · 24, 제목 18 / 1.4(25) — X 를 켜도 높이 49 그대로(전엔 32 버튼이 머리를 56 으로 밀었다, 2026-11-26) */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '16px 16px 8px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
          <h2 id={titleId} style={{ margin: 0, fontSize: 18, fontWeight: 700, lineHeight: 1.4, color: color.labelNormal, wordBreak: 'keep-all' }}>
            {title}
          </h2>
          {description && <p style={{ margin: 0, fontSize: font.body2Size, lineHeight: 1.5, color: color.labelAlternative }}>{description}</p>}
        </div>
        {onClose && (
          // Figma close 칸은 제목 첫 줄 높이(25)이고 누르는 자리 32 가 위아래로 넘친다
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 25, flexShrink: 0 }}>
            <IconButton size={32} aria-label="닫기" onClick={onClose} icon={<CloseIcon />} />
          </div>
        )}
      </div>
      {(children || content) && (
        <div style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', padding: '8px 24px 24px', display: 'flex', flexDirection: 'column', gap: CONTENT_GAP }}>
          {children}
          {content}
        </div>
      )}
      {footer && (
        <div
          style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, padding: '16px 24px', borderTop: `1px solid ${color.lineNeutral}` }}
          // 두 글자 버튼이 49 로 줄지 않게 최소 폭 60 — 기본 팝업과 같다(C51)
          ref={(el) => { if (el) for (const b of Array.from(el.children)) (b as HTMLElement).style.minWidth = '60px'; }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}

function PopupBase({
  open = true,
  size = 'default',
  title,
  description,
  children,
  content,
  footer,
  closable,
  onClose,
  dontShowAgain,
  onDontShowAgainChange,
  id,
  className,
}: PopupProps) {
  const autoId = useId();
  const titleId = id ?? `${autoId}-title`;

  const actionCount = countActions(footer);
  // 버튼 셋 = 첫 버튼이 삭제 같은 보조 동작 — 왼쪽 끝으로 뗀다(C26 ThreeButton)
  const three = actionCount >= 3;
  // X 는 **옵트인**이다 — md 스펙: "X 버튼은 버튼 레이블이 '닫기'가 아닌 경우에만
  // 추가(정보성 모달엔 X 없음)". 컴포넌트는 버튼 레이블의 의미를 알 수 없으므로
  // 호출자가 closable 로 밝힌다. 버튼 개수와 상관없이 켤 수 있다(2.1.0 — 피그마 C50, TwoButton 에도 X).
  const showClose = Boolean(onClose) && closable === true;

  // Esc 로 닫기 — 위험 액션에 취소 수단을 강제하는 규칙의 최소 보장
  useEffect(() => {
    if (!open || !onClose) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const wide = size === 'wide';
  // 넓은 팝업은 딤을 눌러도 닫지 않는다 — 입력 중 실수로 바깥을 눌러 적던 내용이 사라지지 않게(X · Esc 로만)
  const onDimClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!wide && onClose && e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className={className}
      onClick={onDimClick}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        background: DIM_COLOR,
        zIndex: 1000,
      }}
    >
      {wide ? (
        <WidePanel titleId={titleId} title={title} description={description} content={content} footer={footer} onClose={onClose}>
          {children}
        </WidePanel>
      ) : (
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} style={panel}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: HEAD_GAP,
            // Figma: 버튼 개수와 상관없이 좌우 8(spacing-2xs)
            paddingInline: HEAD_PAD_X,
          }}
        >
          <div
            style={{
              display: 'flex',
              // X 는 위쪽 정렬 — 제목이 여러 줄이어도 첫 줄 옆에 있고, 제목이 X 에 붙지 않는다(2026-11-26)
              alignItems: 'flex-start',
              gap: TITLE_X_GAP,
              paddingBlock: TITLE_PAD_Y,
            }}
          >
            <h2 id={titleId} style={{ ...titleStyle, flex: '1 1 auto', minWidth: 0 }}>{title}</h2>
            {showClose && onClose && <CloseButton onClick={onClose} />}
          </div>
          {/* 본문 글자. div 라 짧은 입력도 넣을 수는 있지만 입력칸 · 목록은 content 로 넣는다 */}
          {children && <div style={bodyStyle}>{children}</div>}
          {/* 본문 아래 슬롯 — Figma Show content. 입력칸 같은 컴포넌트를 넣는다(2026-11-26, 전엔 Wide 에만) */}
          {content && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: CONTENT_GAP, paddingTop: CONTENT_PAD_TOP }}>{content}</div>
          )}
        </div>

        {/*
          * 웹 변형의 푸터는 **한 행**이다 — 좌측에 '다시 보지 않기', 우측에 버튼.
          * (모바일은 버튼 줄 아래에 체크박스가 따로 놓인다)
          */}
        {(footer || dontShowAgain !== undefined) && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: FOOTER_GAP, width: '100%' }}>
            {dontShowAgain !== undefined && (
              <Checkbox
                checked={dontShowAgain}
                onChange={(v) => onDontShowAgainChange?.(v)}
                label="다시 보지 않기"
              />
            )}
            {footer && (
              <div
                style={{
                  display: 'flex',
                  flex: '1 0 0',
                  minWidth: 0,
                  gap: BTN_GAP,
                  alignItems: 'center',
                  // 위계가 높은 CTA 가 오른쪽 — 배치는 호출자가 순서로 정한다
                  justifyContent: 'flex-end',
                }}
                /*
                 * 팝업 버튼의 크기 축은 **팝업이 정한다** — 호출자가 size 를 안 주면
                 * Button 기본값(48)이 걸려 radius 12·폰트 16 이 되고, 높이만 32 로
                 * 눌려 Figma 와 어긋난다. 높이·모서리·폰트를 함께 강제해야 한 벌이 된다.
                 * (Button size=32 와 같은 값 — 상수는 아래 BTN_* 에 명시)
                 */
                ref={(el) => {
                  if (!el) return;
                  Array.from(el.children).forEach((child, i) => {
                    const b = child as HTMLElement;
                    b.style.height = `${BTN_H}px`;
                    b.style.borderRadius = `${BTN_RADIUS}px`;
                    b.style.fontSize = `${BTN_FONT}px`;
                    b.style.fontWeight = String(BTN_WEIGHT);
                    b.style.padding = `0 ${BTN_PAD_X}px`;
                    b.style.flex = '0 0 auto';
                    // 확인처럼 짧은 버튼도 폭 60 은 둔다 — Figma 팝업 버튼 최소 폭(C51)
                    b.style.minWidth = '60px';
                    b.style.marginRight = three && i === 0 ? 'auto' : '';
                  });
                }}
              >
                {footer}
              </div>
            )}
          </div>
        )}
      </div>
      )}
    </div>
  );
}

export const Popup = withSupported(PopupBase, {});
