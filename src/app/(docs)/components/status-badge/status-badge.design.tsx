import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { StatusBadge } from '@polarisoffice/pds-react';
import { STATUS_BADGE_ANATOMY, STATUS_BADGE_GUIDELINES, STATUS_BADGE_SPEC, STATUS_BADGE_TONES, STATUS_BADGE_CODE_RULES } from './status-badge.data';

/** Status Badge — Design 탭(2.0.0 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function StatusBadgeDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>회색 면에 상태색 점과 상태 이름을 둔 배지예요. 누를 수 없어요.</p>
      <AnatomyFigure
        // 높이 24 라 원촌으로는 번호 셋이 붙는다 — 견본을 키운다(Chip 과 같은 방식)
        scale={2}
        parts={[
          { n: '01', selector: ':scope > div > span', anchor: 'left' },
          { n: '02', selector: ':scope > div > span > span[aria-hidden]', anchor: 'bottom' },
          { n: '03', selector: '[data-part="label"]', anchor: 'top' },
        ]}
      >
        {/* 라벨은 글자 노드라 잴 수 없어 span 으로 감싼다(Chip 과 같은 방식) */}
        {/* 회색 면이 도해 바탕(회색)에 묻히지 않게 흰 판 위에 올린다 */}
        <div style={{ background: 'var(--color-background-base)', padding: 8, borderRadius: 8 }}>
          <StatusBadge tone="success"><span data-part="label">완료</span></StatusBadge>
        </div>
      </AnatomyFigure>
      <Anatomy items={[...STATUS_BADGE_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Tone</H3>
      <p>점 색만 바뀌고 면과 글자는 모두 같아요.</p>
      <SpecTable
        caption="상태별 쓰는 자리"
        columns={[
          { key: 'sample', header: '실물', width: '30%' },
          { key: 'use', header: '쓰는 자리', width: '70%' },
        ]}
        rows={STATUS_BADGE_TONES.map((t) => ({
          sample: <span inert aria-hidden="true"><StatusBadge tone={t.tone}>{t.label}</StatusBadge></span>,
          use: t.use,
        }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {STATUS_BADGE_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function StatusBadgeSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Status Badge 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '26%' },
          { key: 'value', header: '값', width: '38%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={STATUS_BADGE_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <H3>Tone</H3>
      <SpecTable
        caption="tone 별 점 색"
        columns={[
          { key: 'tone', header: 'tone', width: '24%' },
          { key: 'label', header: '예시', width: '24%' },
          { key: 'token', header: '점 색', width: '52%' },
        ]}
        rows={STATUS_BADGE_TONES.map((t) => ({ tone: <SpecVal>{t.tone}</SpecVal>, label: t.label, token: <SpecVal>{t.token}</SpecVal> }))}
      />
      <ImplementationNotes items={[...STATUS_BADGE_CODE_RULES]} />
    </>
  );
}
