'use client';

import { useLayoutEffect, useRef, useState, type HTMLAttributes } from 'react';

/**
 * 실제 화면 폭(width)으로 그린 견본을 문서 칸에 맞춰 줄여 보여 준다(GNB·LNB·Container aside 처럼 2열·화면 틀이 서려면 넓은 폭이 필요한 것).
 * 배율은 max 를 넘지 않고, 칸이 좁아지면 그만큼 더 줄인다 — 예전엔 0.66 고정이라 좁은 화면에서 칸 밖으로 넘쳤다.
 * 나머지 속성(inert·aria-hidden 등)은 바깥 칸에, style 은 줄이는 안쪽 상자에 붙는다.
 *
 * 칸이 좁으면(NARROW 아래 — 휴대폰) 줄이지 않고 칸 폭 그대로 그린다(2026-11-02 모바일 검수). 1064 를 300 남짓에 담으면
 * 28% 로 줄어 글자를 읽을 수 없었다. 화면 틀 컴포넌트는 화면 폭(미디어 쿼리)으로 모양을 정하므로 휴대폰에선 어차피
 * 휴대폰 모양이고, 그 모양을 제 크기로 보여 주는 것이 맞다.
 */
const NARROW = 600;

export function FitDemo({
  width,
  max = 0.66,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { width: number; max?: number; inert?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ zoom: max, w: width });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth;
      setFit(cw < NARROW ? { zoom: 1, w: cw } : { zoom: Math.min(max, cw / width), w: width });
    };
    // 그리기 전에 한 번 재 둔다 — ResizeObserver 첫 알림은 한 박자 늦어 그 사이 데스크톱 폭으로 칸 밖에 넘쳤다
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, max]);
  return (
    <div ref={ref} {...rest} style={{ width: '100%', minWidth: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ ...style, width: fit.w, flexShrink: 0, zoom: fit.zoom }}>{children}</div>
    </div>
  );
}
