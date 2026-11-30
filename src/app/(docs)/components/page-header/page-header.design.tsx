import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { Button, DownloadIcon, PageHeader } from '@polarisoffice/pds-react';
import { DemoSurface } from '@/components/docs/Demo';
import { PAGE_HEADER_ANATOMY, PAGE_HEADER_GUIDELINES, PAGE_HEADER_LEVELS, PAGE_HEADER_SPEC, PAGE_HEADER_CODE_RULES } from './page-header.data';

/** Page Header — Design 탭(2026-10-26 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function PageHeaderDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>제목과 설명을 왼쪽에, 버튼을 오른쪽 아래에 두는 제목 영역이에요.</p>
      <AnatomyFigure
        parts={[
          { n: '01', selector: 'h3', anchor: 'left' },
          { n: '02', selector: 'p', anchor: 'left' },
          { n: '03', selector: ':scope > div > div:last-child' },
        ]}
      >
        <PageHeader
          as="h3"
          style={{ width: 560 }}
          title="사용자 관리"
          description="회사 구성원의 권한과 사용량을 관리해요."
          moreActions={[{ label: '내보내기', icon: <DownloadIcon size={16} /> }]}
          actions={<Button>구성원 추가</Button>}
        />
      </AnatomyFigure>
      <Anatomy items={[...PAGE_HEADER_ANATOMY]} />

      <H2>Properties</H2>
      <H3>Level</H3>
      <p>화면 맨 위는 page, 화면 안 구역은 section 을 써요.</p>
      <DemoSurface>
        <div inert aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 40, width: '100%' }}>
          <PageHeader
            title="사용자 관리"
            description="회사 구성원의 권한과 사용량을 관리해요."
            moreActions={[{ label: '내보내기', icon: <DownloadIcon size={16} /> }]}
            actions={<Button>구성원 추가</Button>}
          />
          <PageHeader level="section" title="최근 활동" description="지난 7일 동안의 변경 내역이에요." actions={<Button variant="default">전체 보기</Button>} />
        </div>
      </DemoSurface>
      <SpecTable
        caption="제목 두 가지"
        columns={[
          { key: 'name', header: '종류', width: '30%' },
          { key: 'button', header: '버튼 크기', width: '24%' },
          { key: 'use', header: '쓰는 자리', width: '46%' },
        ]}
        rows={PAGE_HEADER_LEVELS.map((l) => ({ name: l.label, button: l.buttonName, use: l.use }))}
      />

      <H3>좁은 화면</H3>
      <p>
        767 이하에서는 버튼 줄을 제목 아래로 내리지 않아요. 제목 줄 오른쪽에 주 버튼과 더보기(⋯)를 두고, 내보내기 같은 보조 동작은 더보기 메뉴로
        접어요. 설명은 제목 아래 한 줄이에요.
      </p>

      <H2>Guidelines</H2>
      <ul>
        {PAGE_HEADER_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function PageHeaderSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Page Header 간격과 색상"
        columns={[
          { key: 'prop', header: '속성', width: '28%' },
          { key: 'value', header: '값', width: '32%' },
          { key: 'desc', header: '설명', width: '40%' },
        ]}
        rows={PAGE_HEADER_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <H3 id="level-values">Level 값</H3>
      <SpecTable
        caption="level 별 제목과 버튼"
        columns={[
          { key: 'level', header: 'level', width: '16%' },
          { key: 'title', header: '제목', width: '34%' },
          { key: 'button', header: '버튼', width: '30%' },
          { key: 'tag', header: '태그', width: '20%' },
        ]}
        rows={PAGE_HEADER_LEVELS.map((l) => ({ level: <SpecVal>{l.level}</SpecVal>, title: <SpecVal>{l.title}</SpecVal>, button: l.button, tag: <SpecVal>{l.tag}</SpecVal> }))}
      />
      <ImplementationNotes items={[...PAGE_HEADER_CODE_RULES]} />
    </>
  );
}
