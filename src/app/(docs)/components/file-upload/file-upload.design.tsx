import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { FileUpload } from '@polarisoffice/pds-react';
import { FileUploadFigure } from './file-upload.demo';
import { DemoCol, DemoRow, DemoSurface } from '@/components/docs/Demo';
import {
  FILE_UPLOAD_ANATOMY,
  FILE_UPLOAD_CODE_RULES,
  FILE_UPLOAD_GUIDELINES,
  FILE_UPLOAD_ITEM_STATES,
  FILE_UPLOAD_SPEC,
  FILE_UPLOAD_SIZES,
  FILE_UPLOAD_STATES,
  FILE_UPLOAD_VARIANTS,
  SAMPLE_FILES,
} from './file-upload.data';

/** File Upload — Design 탭(2026-12 신설). 그림은 inert(살아 있는 견본은 Code 탭) */
export default function FileUploadDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>파일을 고르는 곳, 안내, 고른 파일 목록 세 부분이에요.</p>
      <AnatomyFigure
        layout="side"
        parts={[
          { n: '01', selector: 'button', anchor: 'left' },
          { n: '02', selector: 'button > span > span', anchor: 'right' },
          { n: '03', selector: 'ul', anchor: 'left' },
        ]}
      >
        <div style={{ width: 400 }}>
          <FileUploadFigure variant="dropzone" description="30MB 이하 PDF · 이미지" files={SAMPLE_FILES.slice(0, 1)} />
        </div>
      </AnatomyFigure>
      <Anatomy items={[...FILE_UPLOAD_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Variant</H3>
      <p>쓰는 자리에 따라 두 모양 중 하나를 골라요.</p>
      <DemoSurface>
        <DemoRow gap="wide">
          <DemoCol label="Dropzone">
            <div inert aria-hidden="true" style={{ width: 320, maxWidth: '100%' }}>
              <FileUpload variant="dropzone" description="30MB 이하 JPG · PNG · WEBP" />
            </div>
          </DemoCol>
          <DemoCol label="Field">
            <div inert aria-hidden="true" style={{ width: 320, maxWidth: '100%' }}>
              <FileUpload />
            </div>
          </DemoCol>
        </DemoRow>
      </DemoSurface>
      <ul>
        {FILE_UPLOAD_VARIANTS.map((v) => (
          <li key={v.title}>
            <strong>{v.title}</strong>: {v.desc}
          </li>
        ))}
      </ul>

      <H3>Size</H3>
      <p>입력칸형은 Input Field 와 같은 세 크기예요. 같은 줄 · 같은 폼의 입력칸과 맞춰요.</p>
      <DemoSurface>
        <DemoRow gap="wide">
          {FILE_UPLOAD_SIZES.map((sz) => (
            <DemoCol key={sz.size} label={sz.title}>
              <div inert aria-hidden="true" style={{ width: 240, maxWidth: '100%' }}>
                <FileUpload size={sz.size} />
              </div>
            </DemoCol>
          ))}
        </DemoRow>
      </DemoSurface>
      <ul>
        {FILE_UPLOAD_SIZES.map((sz) => (
          <li key={sz.size}>
            <strong>{sz.title}</strong>: {sz.desc}
          </li>
        ))}
      </ul>

      <H3>State</H3>
      <ul>
        {FILE_UPLOAD_STATES.map((st) => (
          <li key={st.title}>
            <strong>{st.title}</strong>: {st.desc}
          </li>
        ))}
      </ul>

      <H3>File list</H3>
      <p>고른 파일은 아래에 한 줄씩 쌓여요. 오른쪽 X 로 뺄 수 있어요.</p>
      <DemoSurface>
        <div inert aria-hidden="true" style={{ width: 400, maxWidth: '100%' }}>
          <FileUploadFigure files={SAMPLE_FILES} />
        </div>
      </DemoSurface>
      <ul>
        {FILE_UPLOAD_ITEM_STATES.map((st) => (
          <li key={st.title}>
            <strong>{st.title}</strong>: {st.desc}
          </li>
        ))}
      </ul>

      <H2>Guidelines</H2>
      <ul>
        {FILE_UPLOAD_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function FileUploadSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="File Upload 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '36%' },
          { key: 'desc', header: '설명', width: '36%' },
        ]}
        rows={FILE_UPLOAD_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...FILE_UPLOAD_CODE_RULES]} />
    </>
  );
}
