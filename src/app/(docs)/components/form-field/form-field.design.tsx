import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { DatePicker, FormField, InputField, SegmentControl, Select, Textarea } from '@polarisoffice/pds-react';
import { DemoCol, DemoRow, DemoSurface } from '@/components/docs/Demo';
import { FORM_FIELD_ANATOMY, FORM_FIELD_CONTROLS, FORM_FIELD_GUIDELINES, FORM_FIELD_SPEC, FORM_FIELD_CODE_RULES } from './form-field.data';

/** Form Field — Design 탭(2026-10-26 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function FormFieldDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>입력칸 하나를 감싸 제목·필수 표시·도움말을 붙이는 틀이에요. 입력칸 자체는 그리지 않아요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: ':scope > div > label', anchor: 'left' },
          { n: '02', selector: ':scope > div > label > span' },
          { n: '03', selector: ':scope > div > div', anchor: 'right' },
          { n: '04', selector: ':scope > div > span', anchor: 'left' },
        ]}
      >
        <FormField label="이메일" required helper="회사 이메일을 적어요." style={{ width: 320 }}>
          <InputField size="md" placeholder="name@company.com" />
        </FormField>
      </AnatomyFigure>
      <Anatomy items={[...FORM_FIELD_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Control</H3>
      <p>어떤 입력칸을 넣어도 제목·문구 자리와 간격이 같아요.</p>
      <ul>
        {FORM_FIELD_CONTROLS.map((c) => (
          <li key={c.title}>
            <strong>{c.title}</strong>: {c.desc}
          </li>
        ))}
      </ul>
      <DemoSurface>
        <DemoRow gap="wide">
          <DemoCol label="InputField">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="이름" required helper="실명으로 적어 주세요.">
                <InputField size="md" placeholder="홍길동" />
              </FormField>
            </div>
          </DemoCol>
          <DemoCol label="Select">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="부서" helper="소속 부서를 골라요.">
                <Select size="md" placeholder="선택" options={[{ value: 'a', label: '디자인팀' }]} />
              </FormField>
            </div>
          </DemoCol>
          <DemoCol label="Textarea">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="요청 내용">
                <Textarea placeholder="내용을 입력하세요" />
              </FormField>
            </div>
          </DemoCol>
          <DemoCol label="SegmentControl">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="응답 방식" helper="참여자가 고를 수 있는 방식이에요.">
                <SegmentControl items={[{ value: 'one', label: '하나만' }, { value: 'multi', label: '여러 개' }]} defaultValue="one" />
              </FormField>
            </div>
          </DemoCol>
          <DemoCol label="DatePicker">
            <div inert aria-hidden="true" style={{ width: 280 }}>
              <FormField label="기간" required>
                <DatePicker mode="range" />
              </FormField>
            </div>
          </DemoCol>
        </DemoRow>
      </DemoSurface>

      <H3>State</H3>
      <p>오류가 있으면 입력칸 테두리가 오류색이 되고, 도움말 자리에 오류 문구가 떠요.</p>
      <DemoSurface>
        <DemoRow gap="wide">
          <DemoCol label="기본">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="이메일" required helper="회사 이메일을 적어요.">
                <InputField size="md" placeholder="name@company.com" />
              </FormField>
            </div>
          </DemoCol>
          <DemoCol label="오류">
            <div inert aria-hidden="true" style={{ width: 220 }}>
              <FormField label="이메일" required error="이메일 형식이 아니에요.">
                <InputField size="md" defaultValue="name@" />
              </FormField>
            </div>
          </DemoCol>
        </DemoRow>
      </DemoSurface>

      <H2>Guidelines</H2>
      <ul>
        {FORM_FIELD_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function FormFieldSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Form Field 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '26%' },
          { key: 'value', header: '값', width: '38%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={FORM_FIELD_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...FORM_FIELD_CODE_RULES]} />
    </>
  );
}
