import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { Lnb } from '@polarisoffice/pds-react';
import { DemoSurface } from '@/components/docs/Demo';
import { LNB_ANATOMY, LNB_GUIDELINES, LNB_SPEC, LNB_TYPES, LNB_CODE_RULES } from './lnb.data';
import { DEMO_SECTIONS } from './lnb.code';

const frame = { height: 420, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden', background: 'var(--color-background-base)' } as const;

/** LNB — Design 탭(2.0.0 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function LnbDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>화면 왼쪽 세로 메뉴예요. 묶음 이름과 항목으로 이뤄져요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope nav > div:first-child > div', anchor: 'right' },
          { n: '02', selector: ':scope nav > div:first-child li:nth-child(2) > *', anchor: 'right' },
          { n: '03', selector: ':scope nav > div:first-child li:first-child span[aria-hidden]', anchor: 'left' },
        ]}
      >
        <div style={{ ...frame, height: 300 }}>
          <Lnb variant="icon" sections={DEMO_SECTIONS} />
        </div>
      </AnatomyFigure>
      <Anatomy items={[...LNB_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Type</H3>
      <p>글자형, 아이콘형, 아이콘만 남는 접힌 아이콘형 세 가지예요.</p>
      <DemoSurface>
        <div inert aria-hidden="true" style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={frame}><Lnb sections={DEMO_SECTIONS} /></div>
          <div style={frame}><Lnb variant="icon" sections={DEMO_SECTIONS} /></div>
          <div style={frame}><Lnb variant="icon" collapsed sections={DEMO_SECTIONS} /></div>
        </div>
      </DemoSurface>
      <SpecTable
        caption="세 가지 모양"
        columns={[
          { key: 'name', header: '종류', width: '22%' },
          { key: 'look', header: '모양', width: '36%' },
          { key: 'use', header: '쓰는 곳', width: '42%' },
        ]}
        rows={LNB_TYPES.map((t) => ({ name: t.label, look: t.look, use: t.use }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {LNB_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function LnbSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="LNB 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '38%' },
          { key: 'desc', header: '설명', width: '34%' },
        ]}
        rows={LNB_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...LNB_CODE_RULES]} />
    </>
  );
}
