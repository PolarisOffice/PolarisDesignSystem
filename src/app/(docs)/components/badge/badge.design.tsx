import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import { Badge, PillBadge } from '@polarisoffice/pds-react';
import { PILL_BADGE_CODE_RULES, PILL_BADGE_GUIDELINES, PILL_BADGE_SIZES, PILL_BADGE_SPEC, PILL_BADGE_TONES } from './pill-badge.data';
import { BADGE_ANATOMY, BADGE_CODE_RULES, BADGE_GUIDELINES, BADGE_SIZES, BADGE_SPEC, BADGE_TONES } from './badge.data';

/** Badge — Design 탭(2.1.0 페이지 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function BadgeDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>모서리 6 의 작은 네모에 짧은 글자를 담은 라벨이에요. 누를 수 없어요.</p>
      <Anatomy items={[...BADGE_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Tone</H3>
      <p>색만 정해요. 어떤 뜻에 어떤 색을 쓸지는 아래 표를 따라요.</p>
      <SpecTable
        caption="색별 쓰는 자리"
        columns={[
          { key: 'sample', header: '실물', width: '30%' },
          { key: 'use', header: '쓰는 자리', width: '70%' },
        ]}
        rows={BADGE_TONES.map((t) => ({
          sample: <span inert aria-hidden="true"><Badge tone={t.tone}>{t.label}</Badge></span>,
          use: t.use,
        }))}
      />
      <H3>Size</H3>
      <SpecTable
        caption="크기"
        columns={[
          { key: 'sample', header: '실물', width: '30%' },
          { key: 'desc', header: '설명', width: '70%' },
        ]}
        rows={BADGE_SIZES.map((s) => ({
          sample: <span inert aria-hidden="true"><Badge size={s.size} tone={s.size === 'xs' ? 'red' : 'neutral'}>{s.label}</Badge></span>,
          desc: s.desc,
        }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {BADGE_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>

      <H2>Pill Badge</H2>
      <p>
        진하게 눈에 띄어야 하는 짧은 표시는 진한 색 알약(Pill Badge)을 써요. 면이 색이고 글자는 흰색이에요. 색의 뜻은 Badge 와 같아요.
      </p>
      <H3>Pill Badge Tone</H3>
      <SpecTable
        caption="Pill Badge 색별 쓰는 자리"
        columns={[
          { key: 'sample', header: '실물', width: '30%' },
          { key: 'use', header: '쓰는 자리', width: '70%' },
        ]}
        rows={PILL_BADGE_TONES.map((t) => ({
          sample: <span inert aria-hidden="true"><PillBadge tone={t.tone}>{t.label}</PillBadge></span>,
          use: t.use,
        }))}
      />
      <H3>Pill Badge Size</H3>
      <SpecTable
        caption="Pill Badge 크기"
        columns={[
          { key: 'sample', header: '실물', width: '30%' },
          { key: 'desc', header: '설명', width: '70%' },
        ]}
        rows={PILL_BADGE_SIZES.map((x) => ({
          sample: <span inert aria-hidden="true"><PillBadge size={x.size}>{x.label}</PillBadge></span>,
          desc: x.desc,
        }))}
      />
      <H3>Badge 와 Pill Badge 고르기</H3>
      <ul>
        <li>역할 · 분류 · 버전 옆 표시처럼 조용히 알려 주면 되는 라벨은 Badge(옅은 색 네모)예요.</li>
        <li>카드 · 배너의 새 기능처럼 눈에 띄어야 하는 표시는 Pill Badge(진한 색 알약)예요.</li>
        <li>제목 옆 아주 작은 한 글자 표시는 Badge xs(네모), 숫자는 Pill Badge xs(동그라미)예요.</li>
        {PILL_BADGE_GUIDELINES.slice(1).map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function BadgeSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Badge 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '22%' },
          { key: 'value', header: '값', width: '42%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={BADGE_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <H3>Badge 색</H3>
      <SpecTable
        caption="tone 별 색"
        columns={[
          { key: 'tone', header: 'tone', width: '20%' },
          { key: 'label', header: '예시', width: '20%' },
          { key: 'token', header: '색', width: '60%' },
        ]}
        rows={BADGE_TONES.map((t) => ({ tone: <SpecVal>{t.tone}</SpecVal>, label: t.label, token: <SpecVal>{t.token}</SpecVal> }))}
      />
      <ImplementationNotes items={[...BADGE_CODE_RULES]} />

      <H2>Pill Badge Specification</H2>
      <SpecTable
        caption="Pill Badge 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '22%' },
          { key: 'value', header: '값', width: '42%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={PILL_BADGE_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <H3>Pill Badge 면 색</H3>
      <SpecTable
        caption="Pill Badge tone 별 면 색"
        columns={[
          { key: 'tone', header: 'tone', width: '20%' },
          { key: 'label', header: '예시', width: '20%' },
          { key: 'token', header: '면 색', width: '60%' },
        ]}
        rows={PILL_BADGE_TONES.map((t) => ({ tone: <SpecVal>{t.tone}</SpecVal>, label: t.label, token: <SpecVal>{t.token}</SpecVal> }))}
      />
      <ImplementationNotes items={[...PILL_BADGE_CODE_RULES]} />
    </>
  );
}
