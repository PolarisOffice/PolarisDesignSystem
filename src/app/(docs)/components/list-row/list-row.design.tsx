import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { Button, ListRow, Toggle, UserIcon } from '@polarisoffice/pds-react';
import { DemoSurface } from '@/components/docs/Demo';
import { LIST_ROW_ANATOMY, LIST_ROW_GUIDELINES, LIST_ROW_SPEC, LIST_ROW_TRAILING, LIST_ROW_CODE_RULES } from './list-row.data';

const card = { width: '100%', maxWidth: 480, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden', background: 'var(--color-background-base)' } as const;

/** List Row — Design 탭(2.0.0 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function ListRowDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>목록·설정 화면의 한 줄이에요. 왼쪽 아이콘, 제목·설명, 오른쪽 하나로 이뤄져요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope > div > span:first-child' },
          { n: '02', selector: ':scope > div > span:nth-child(2) > span:first-child', anchor: 'left' },
          { n: '03', selector: ':scope > div > span:nth-child(2) > span:last-child', anchor: 'left' },
          { n: '04', selector: ':scope > div > span:last-child', anchor: 'right' },
        ]}
      >
        <ListRow style={{ width: 400 }} leading={<UserIcon size={24} />} title="언어" description="화면에 쓰는 언어" trailing="한국어" />
      </AnatomyFigure>
      <Anatomy items={[...LIST_ROW_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Trailing</H3>
      <p>오른쪽 자리에는 네 가지 중 하나를 둬요.</p>
      <DemoSurface>
        <div inert aria-hidden="true" style={card}>
          <ListRow leading={<UserIcon size={24} />} title="계정" description="이름과 이메일을 바꿔요" chevron />
          <ListRow title="언어" trailing="한국어" />
          <ListRow title="알림 받기" trailing={<Toggle checked aria-label="알림 받기" />} />
          <ListRow title="비밀번호" description="마지막 변경 3개월 전" trailing={<Button variant="default" size={32}>변경</Button>} />
        </div>
      </DemoSurface>
      <SpecTable
        caption="오른쪽 자리 네 가지"
        columns={[
          { key: 'name', header: '종류', width: '26%' },
          { key: 'use', header: '쓰는 자리', width: '74%' },
        ]}
        rows={LIST_ROW_TRAILING.map((t) => ({ name: t.name, use: t.use }))}
      />

      <H2>Guidelines</H2>
      <ul>
        {LIST_ROW_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function ListRowSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="List Row 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '38%' },
          { key: 'desc', header: '설명', width: '34%' },
        ]}
        rows={LIST_ROW_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <H3>Trailing</H3>
      <SpecTable
        caption="오른쪽 자리와 props"
        columns={[
          { key: 'name', header: '종류', width: '22%' },
          { key: 'prop', header: 'props', width: '78%' },
        ]}
        rows={LIST_ROW_TRAILING.map((t) => ({ name: t.name, prop: <SpecVal>{t.prop}</SpecVal> }))}
      />
      <ImplementationNotes items={[...LIST_ROW_CODE_RULES]} />
    </>
  );
}
