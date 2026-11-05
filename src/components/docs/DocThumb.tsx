import type { CSSProperties } from 'react';

/**
 * 문서 미리보기 그림 — Card 예제의 미디어 자리에 넣는 견본(2.0.0, 피그마 Card 시안 보드와 같은 모양).
 * 실제 앱은 여기에 썸네일 이미지를 넣는다. 색은 토큰 변수라 다크에서도 따라간다.
 */
export type DocKind = 'slide' | 'sheet' | 'doc' | 'pdf';

const FORMAT: Record<DocKind, { label: string; color: string }> = {
  slide: { label: 'PPTX', color: 'var(--color-format-slide)' },
  sheet: { label: 'XLSX', color: 'var(--color-format-sheet)' },
  doc: { label: 'DOCX', color: 'var(--color-format-word)' },
  pdf: { label: 'PDF', color: 'var(--color-format-pdf)' },
};

const page: CSSProperties = {
  position: 'relative',
  boxSizing: 'border-box',
  background: 'var(--color-background-base)',
  borderRadius: 4,
  boxShadow: 'var(--shadow-sm)',
  overflow: 'hidden',
};
const line = (w: number | string, extra?: CSSProperties): CSSProperties => ({ width: w, height: 4, borderRadius: 2, background: 'var(--color-fill-strong)', ...extra });

export default function DocThumb({ kind, chip = true }: { kind: DocKind; chip?: boolean }) {
  const f = FORMAT[kind];
  let sheet;
  if (kind === 'slide') {
    sheet = (
      <div style={{ ...page, width: 176, height: 99, padding: '16px 14px' }}>
        <div style={line(72, { height: 8, background: 'var(--color-label-normal)', opacity: 0.85 })} />
        <div style={line(104, { marginTop: 7 })} />
        <div style={line(84, { marginTop: 5 })} />
        <div style={{ position: 'absolute', right: 14, bottom: 12, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
          {[18, 30, 44].map((h, i) => (
            <span key={h} style={{ width: 14, height: h, borderRadius: 2, background: f.color, opacity: i === 2 ? 1 : 0.35 }} />
          ))}
        </div>
      </div>
    );
  } else if (kind === 'sheet') {
    sheet = (
      <div style={{ ...page, width: 168, height: 104, backgroundImage: 'linear-gradient(var(--color-line-neutral) 1px, transparent 1px), linear-gradient(90deg, var(--color-line-neutral) 1px, transparent 1px)', backgroundSize: '42px 17px', backgroundPosition: '-1px 1px' }}>
        <div style={{ height: 18, background: f.color, opacity: 0.14 }} />
      </div>
    );
  } else {
    sheet = (
      <div style={{ ...page, width: 88, height: 116, padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {kind === 'pdf' ? (
          <div style={{ width: 64, height: 36, borderRadius: 3, background: 'var(--color-fill-normal)', marginBottom: 4 }} />
        ) : (
          <div style={line(40, { height: 6, background: f.color, marginBottom: 4 })} />
        )}
        {[64, 60, 64, 48, 64, 56].map((w, i) => (
          <div key={i} style={line(w)} />
        ))}
      </div>
    );
  }
  return (
    <>
      {sheet}
      {chip && (
        <span
          style={{
            position: 'absolute',
            left: 12,
            bottom: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            height: 24,
            padding: '0 8px',
            borderRadius: 6,
            border: '1px solid var(--color-line-neutral)',
            background: 'var(--color-background-base)',
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--color-label-neutral)',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: 2, background: f.color }} />
          {f.label}
        </span>
      )}
    </>
  );
}
