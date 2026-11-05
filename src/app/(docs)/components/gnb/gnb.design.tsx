import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { Gnb, IconButton, SearchIcon, UserIcon } from '@polarisoffice/pds-react';
import { DemoSurface } from '@/components/docs/Demo';
import { FitDemo } from '@/components/docs/FitDemo';
import { GNB_ANATOMY, GNB_GUIDELINES, GNB_LAYOUTS, GNB_SPEC, GNB_CODE_RULES } from './gnb.data';
import { DemoBrand } from './gnb.code';

const actions = (
  <>
    <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
    <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
  </>
);
const MENU = [{ label: '홈' }, { label: '신청', active: true }, { label: '결재' }, { label: '관리' }];

/** GNB — Design 탭(2.0.0 신설). 문서 칸이 좁아 실제 폭(1280)으로 그리고 줄여 보여 준다 */
export default function GnbDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>화면 맨 위 한 줄이에요. 로고 · 메뉴 · 도구 세 칸으로 이뤄져요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope header > div > div:first-child', anchor: 'left' },
          { n: '02', selector: ':scope header nav' },
          { n: '03', selector: ':scope header > div > div:last-child', anchor: 'right' },
        ]}
      >
        <div style={{ width: 720 }}>
          <Gnb sticky={false} brand={<DemoBrand />} items={MENU} actions={actions} />
        </div>
      </AnatomyFigure>
      <Anatomy items={[...GNB_ANATOMY]} />

      <H2>Properties</H2>
      <H3>메뉴 있음 · 없음</H3>
      <p>메뉴가 5개 이하면 가운데에 두고, 그보다 많으면 비워 두고 LNB 에 둬요.</p>
      <DemoSurface>
        <FitDemo width={1064} inert aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Gnb sticky={false} brand={<DemoBrand />} items={MENU} actions={actions} />
          <Gnb sticky={false} brand={<DemoBrand />} actions={actions} />
        </FitDemo>
      </DemoSurface>
      <SpecTable
        caption="화면 틀 두 가지"
        columns={[
          { key: 'name', header: '틀', width: '26%' },
          { key: 'when', header: '쓰는 때', width: '30%' },
          { key: 'how', header: '구성', width: '44%' },
        ]}
        rows={GNB_LAYOUTS.map((l) => ({ name: l.name, when: l.when, how: l.how }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {GNB_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function GnbSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="GNB 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '38%' },
          { key: 'desc', header: '설명', width: '34%' },
        ]}
        rows={GNB_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...GNB_CODE_RULES]} />
    </>
  );
}
