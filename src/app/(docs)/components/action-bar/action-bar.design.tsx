import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { ActionBar, Button } from '@polarisoffice/pds-react';
import { DemoCol, DemoRow, DemoSurface } from '@/components/docs/Demo';
import { ACTION_BAR_ANATOMY, ACTION_BAR_GUIDELINES, ACTION_BAR_LAYOUTS, ACTION_BAR_SPEC, ACTION_BAR_CODE_RULES } from './action-bar.data';

/**
 * 작은 화면 틀 — 위에 본문 줄 몇 개, 맨 아래에 버튼 줄. Action Bar 는 본문 폭에 맞춰 좌우 여백 없이 놓이는데,
 * 바만 떼어 그리면 버튼이 흰 띠 끝에 붙어 잘린 그림처럼 보였다(2026-11-16 피드백). 화면 안에 놓아 자리를 보여 준다.
 */
function MiniScreen({ width, children }: { width: number; children: React.ReactNode }) {
  return (
    <div
      inert
      aria-hidden="true"
      style={{
        boxSizing: 'border-box',
        width,
        maxWidth: '100%',
        padding: '20px 20px 0',
        border: '1px solid var(--color-line-neutral)',
        borderRadius: 12,
        background: 'var(--color-background-base)',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 28 }}>
        {[45, 100, 80].map((w) => (
          <span key={w} style={{ display: 'block', width: `${w}%`, height: 10, borderRadius: 4, background: 'var(--color-fill-normal)' }} />
        ))}
      </div>
      {children}
    </div>
  );
}

/** Action Bar — Design 탭(2.0.0 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function ActionBarDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>폼·설정 화면 아래 버튼 줄이에요. 위에 구분선을 두고 버튼은 오른쪽에 모아요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope > div', anchor: 'left' },
          { n: '02', selector: ':scope > div > span', anchor: 'left' },
          { n: '03', selector: ':scope > div > div', anchor: 'right' },
        ]}
      >
        <ActionBar style={{ width: 560 }} message="저장하지 않은 변경이 있어요">
          <Button variant="default">취소</Button>
          <Button>저장</Button>
        </ActionBar>
      </AnatomyFigure>
      <Anatomy items={[...ACTION_BAR_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Layout</H3>
      <p>화면 폭에 따라 저절로 바뀌어요. 모바일에서는 버튼이 48 로 커지고 줄을 꽉 채워요.</p>
      <DemoSurface>
        <DemoRow gap="wide">
          <DemoCol label="데스크톱">
            <MiniScreen width={440}>
              <ActionBar>
                <Button variant="default">취소</Button>
                <Button>저장</Button>
              </ActionBar>
            </MiniScreen>
          </DemoCol>
          <DemoCol label="모바일">
            {/* 모바일 모양은 화면 폭으로 정해진다 — 문서 화면에서는 같은 모양을 버튼 48 · 꽉 채움으로 그린다 */}
            <MiniScreen width={280}>
              <div style={{ display: 'flex', gap: 8, padding: '12px 0', borderTop: '1px solid var(--color-line-neutral)', background: 'var(--color-background-base)' }}>
                <Button variant="default" size={48} style={{ flex: '1 1 0' }}>취소</Button>
                <Button size={48} style={{ flex: '1 1 0' }}>저장</Button>
              </div>
            </MiniScreen>
          </DemoCol>
        </DemoRow>
      </DemoSurface>
      <SpecTable
        caption="화면 폭별 모양"
        columns={[
          { key: 'name', header: '화면', width: '34%' },
          { key: 'button', header: '버튼', width: '40%' },
          { key: 'message', header: '안내 문구', width: '26%' },
        ]}
        rows={ACTION_BAR_LAYOUTS.map((l) => ({ name: l.name, button: l.button, message: l.message }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {ACTION_BAR_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function ActionBarSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Action Bar 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '26%' },
          { key: 'value', header: '값', width: '40%' },
          { key: 'desc', header: '설명', width: '34%' },
        ]}
        rows={ACTION_BAR_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...ACTION_BAR_CODE_RULES]} />
    </>
  );
}
