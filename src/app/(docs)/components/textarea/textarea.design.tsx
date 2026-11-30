import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { Textarea } from '@polarisoffice/pds-react';
import { DemoCol, DemoRow, DemoSurface } from '@/components/docs/Demo';
import { TEXTAREA_ANATOMY, TEXTAREA_GUIDELINES, TEXTAREA_SPEC, TEXTAREA_STATES, TEXTAREA_CODE_RULES } from './textarea.data';

/** Textarea — Design 탭(2026-10-26 신설). 상태 그림은 inert(살아 있는 데모는 Code 탭) */
export default function TextareaDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>InputField 와 같은 선·모서리·글자를 쓰는 여러 줄 입력칸이에요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope > div', anchor: 'left' },
          { n: '02', selector: 'textarea' },
          { n: '03', selector: ':scope > div > span', anchor: 'right' },
        ]}
      >
        <Textarea fullWidth={false} style={{ width: 320 }} maxLength={2000} showCount defaultValue="화면 맨 위 제목 영역이 페이지마다 달라요. 같은 자리에 같은 크기로 맞춰 주세요." />
      </AnatomyFigure>
      <Anatomy items={[...TEXTAREA_ANATOMY]} />

      <H2>Properties</H2>
      <H3>State</H3>
      <p>기본·입력 중·오류·비활성 네 상태예요. 입력 중은 포커스를 받으면 자동으로 바뀌어요.</p>
      <DemoSurface>
        <DemoRow gap="wide">
          {TEXTAREA_STATES.filter((st) => st.title !== '입력 중').map((st) => (
            <DemoCol key={st.title} label={st.title}>
              <div inert aria-hidden="true" style={{ width: 240 }}>
                <Textarea placeholder="내용을 입력하세요" invalid={st.title === '오류'} disabled={st.title === '비활성'} defaultValue={st.title === '비활성' ? '입력한 내용도 흐려져요' : undefined} />
              </div>
            </DemoCol>
          ))}
        </DemoRow>
      </DemoSurface>
      <ul>
        {TEXTAREA_STATES.map((st) => (
          <li key={st.title}>
            <strong>{st.title}</strong>: {st.desc}
          </li>
        ))}
      </ul>

      <H3>Counter</H3>
      <p>글자 수 제한이 있으면 오른쪽 아래에 지금 글자 수와 최대 글자 수를 보여 줘요.</p>

      <H2>Guidelines</H2>
      <ul>
        {TEXTAREA_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function TextareaSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Textarea 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '36%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={TEXTAREA_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...TEXTAREA_CODE_RULES]} />
    </>
  );
}
