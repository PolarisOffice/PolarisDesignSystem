'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { SegmentControl, Skeleton } from '@polarisoffice/pds-react';
import { withBase } from '@/lib/basePath';
import type { TemplateState } from '@/templates/templates.data';
import s from './TemplateFrame.module.css';

/**
 * 템플릿 미리보기 — /template-view/[slug] 를 iframe 으로 띄운다.
 * iframe 폭이 곧 앱 화면 폭이라 GNB · LNB 반응형(960 이하 햄버거)이 실제로 바뀐다.
 * 문서 칸보다 넓은 화면(데스크톱 1280)은 칸에 맞게 줄여서 보여 준다.
 */

const VIEWPORTS = {
  desktop: { label: '데스크톱', w: 1280, h: 800 },
  tablet: { label: '태블릿', w: 768, h: 900 },
  mobile: { label: '모바일', w: 375, h: 760 },
} as const;
type Viewport = keyof typeof VIEWPORTS;

export const templateViewUrl = (slug: string, state?: string) =>
  withBase(`/template-view/${slug}${state ? `?state=${encodeURIComponent(state)}` : ''}`);

/** 칸 폭을 재서 w 를 넣을 배율(최대 1) */
function useFitScale(w: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return { ref, scale };
}

export function TemplatePreview({ slug, name, states }: { slug: string; name: string; states?: TemplateState[] }) {
  const [vp, setVp] = useState<Viewport>('desktop');
  // 휴대폰에서 열면 모바일 화면부터 — 데스크톱 1280 을 300 남짓에 담으면 26% 로 줄어 읽을 수 없었다(2026-11-02 모바일 검수).
  // 서버 렌더와 첫 화면이 같아야 해서 처음엔 데스크톱으로 그리고 마운트 뒤에 바꾼다
  useLayoutEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) setVp('mobile');
  }, []);
  const [state, setState] = useState(states?.[0]?.value);
  const { w, h } = VIEWPORTS[vp];
  const { ref, scale } = useFitScale(w);

  return (
    <div className={s.preview}>
      <div className={s.bar}>
        <SegmentControl
          variant="outlined"
          size="sm"
          value={vp}
          onChange={(v) => setVp(v as Viewport)}
          items={Object.entries(VIEWPORTS).map(([value, v]) => ({ value, label: v.label }))}
        />
        <div className={s.barEnd}>
          {states && states.length > 1 && (
            <SegmentControl variant="outlined" size="sm" value={state} onChange={setState} items={states.map((st) => ({ value: st.value, label: st.label }))} />
          )}
          {/* 새 창은 지금 고른 상태 그대로, 폭은 브라우저 창 폭 */}
          <a className={s.open} href={templateViewUrl(slug, state === states?.[0]?.value ? undefined : state)} target="_blank" rel="noreferrer">
            새 창에서 보기 ↗
          </a>
        </div>
      </div>
      <div ref={ref} className={s.stage} style={{ height: scale ? h * scale : h * 0.5 }}>
        {scale > 0 && (
          <iframe
            key={`${vp}-${state}`}
            className={s.frame}
            title={`${name} 미리보기`}
            src={templateViewUrl(slug, state === states?.[0]?.value ? undefined : state)}
            style={{ width: w, height: h, transform: `scale(${scale})` }}
          />
        )}
      </div>
    </div>
  );
}

/** 목록 카드 썸네일 — 데스크톱 화면을 줄여서. 눌리지 않고 읽히지 않는다(카드 링크가 대신).
 *  iframe 이 다 뜰 때까지 Skeleton 을 보여 준다(템플릿 9장을 한꺼번에 띄워 오래 걸린다 — 2026-11-04). */
export function TemplateThumb({ slug }: { slug: string }) {
  const { w, h } = VIEWPORTS.desktop;
  const { ref, scale } = useFitScale(w);
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} className={s.thumb} style={{ height: scale ? h * scale : undefined }} aria-hidden="true">
      {!loaded && (
        <div className={s.thumbLoading}>
          <Skeleton width="100%" height="100%" />
        </div>
      )}
      {scale > 0 && (
        <iframe
          className={s.frame}
          title=""
          tabIndex={-1}
          loading="lazy"
          src={templateViewUrl(slug)}
          onLoad={() => setLoaded(true)}
          style={{ width: w, height: h, transform: `scale(${scale})`, opacity: loaded ? 1 : 0 }}
        />
      )}
    </div>
  );
}
