import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import DocThumb from '@/components/docs/DocThumb';
import type { ReactNode } from 'react';
import { Button, Card, IconButton, ListRow, MoreIcon, ProgressBar, StatusBadge } from '@polarisoffice/pds-react';
import UsageGrid from '@/components/docs/UsageGrid';
import { CaseBlock, CaseList } from '@/components/docs/CaseList';
import { DemoCol, DemoRow, DemoSurface } from '@/components/docs/Demo';
import { CARD_ANATOMY, CARD_ANTI_CASES, CARD_CASES, CARD_CODE_RULES, CARD_LAYOUT, CARD_SPEC, CARD_STATES, CARD_USAGE, CARD_WRITING } from './card.data';

const more = <IconButton size={28} icon={<MoreIcon size={18} />} aria-label="더보기" />;

/** Card — Design 탭(2.0.0 신설). 그림은 inert(살아 있는 데모는 Code 탭) */
export default function CardDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <p>정보 한 묶음을 담는 면이에요. 제목 말고는 모두 넣고 뺄 수 있어요.</p>
      <AnatomyFigure
        layout="side"
        parts={[
          { n: '01', selector: ':scope > div > span:nth-child(1)', anchor: 'left' },
          { n: '08', selector: ':scope > div > span:nth-child(1) > span:last-child', anchor: 'right' },
          { n: '02', selector: ':scope > div > span:nth-child(2) > span:first-child > span:first-child > span:first-child', anchor: 'left' },
          { n: '05', selector: ':scope > div > span:nth-child(2) > span:nth-child(2)', anchor: 'right' },
          { n: '03', selector: ':scope > div > span:nth-child(2) > span:first-child > span:first-child > span:last-child', anchor: 'right' },
          { n: '04', selector: ':scope > div > span:nth-child(2) > span:first-child > span:nth-child(2)', anchor: 'left' },
          { n: '06', selector: ':scope > div > span:nth-child(3)', anchor: 'left' },
          { n: '07', selector: ':scope > div > span:nth-child(4)', anchor: 'left' },
        ]}
      >
        <Card
            style={{ width: 340 }}
            media={<DocThumb kind="slide" />}
            isNew
            title="사업 계획.pptx"
            badge={<StatusBadge tone="info">진행 중</StatusBadge>}
            description="김하늘 · 10분 전"
            action={more}
            footer={
              <>
                <span>팀 폴더 · 디자인</span>
                <Button variant="default" size={32}>열기</Button>
              </>
            }
          >
            <span style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--color-label-alternative)', marginBottom: 8 }}>
              <span>검토 진행</span>
              <span>3 / 5</span>
            </span>
            <ProgressBar type="determinate" value={60} aria-label="검토 진행" />
          </Card>
      </AnatomyFigure>
      <Anatomy items={[...CARD_ANATOMY]} />

      <H2>Properties</H2>
      <H3>State</H3>
      <p>누르거나 고를 수 있는 카드만 상태가 바뀌어요. 보기만 하는 카드는 기본 모양 하나예요.</p>
      <DemoSurface>
        <div inert aria-hidden="true">
          <DemoRow align="left" gap="wide">
            <DemoCol label="기본">
              <Card style={{ width: 220 }} selected={false} title="회의록" description="안건과 결정한 것" />
            </DemoCol>
            <DemoCol label="마우스를 올렸을 때">
              <Card style={{ width: 220, border: '1px solid var(--color-line-normal)', boxShadow: 'var(--shadow-sm)' }} selected={false} title="회의록" description="안건과 결정한 것" />
            </DemoCol>
            <DemoCol label="선택됨">
              <Card style={{ width: 220 }} selected title="회의록" description="안건과 결정한 것" />
            </DemoCol>
            <DemoCol label="쓸 수 없음">
              <Card style={{ width: 220 }} selected={false} disabled title="회의록" description="안건과 결정한 것" />
            </DemoCol>
          </DemoRow>
        </div>
      </DemoSurface>
      <SpecTable
        caption="상태 네 가지"
        columns={[
          { key: 'name', header: '상태', width: '22%' },
          { key: 'look', header: '모양', width: '36%' },
          { key: 'use', header: '쓰는 자리', width: '42%' },
        ]}
        rows={CARD_STATES.map((s) => ({ name: s.name, look: s.look, use: s.use }))}
      />

      <H3>New</H3>
      <p>새로 생긴 항목은 New 로 알려요. 미리보기가 있으면 미리보기 오른쪽 위에 띄우고, 없으면 제목 옆에 붙여요.</p>
      <DemoSurface>
        <div inert aria-hidden="true">
          <DemoRow align="left" gap="wide">
            <DemoCol label="미리보기가 있을 때">
              <Card style={{ width: 260 }} media={<DocThumb kind="slide" />} isNew title="하반기 사업 계획.pptx" description="김하늘 · 10분 전" action={more} />
            </DemoCol>
            <DemoCol label="미리보기가 없을 때">
              <Card style={{ width: 260 }} isNew title="11월 장비 구매 요청" description="박서준 · 어제" action={more} />
            </DemoCol>
          </DemoRow>
        </div>
      </DemoSurface>

      <H3>Select</H3>
      <p>고르는 카드는 고른 카드에 파란 선과 체크를 보여 줘요. 체크는 미리보기가 있으면 왼쪽 위에, 없으면 오른쪽 위에 둬요.</p>
      <DemoSurface>
        <div inert aria-hidden="true">
          <DemoRow align="left" gap="wide">
            <DemoCol label="미리보기가 있을 때">
              <Card style={{ width: 240 }} media={<DocThumb kind="doc" chip={false} />} selected title="회의록" description="참석자와 결정한 것" />
            </DemoCol>
            <DemoCol label="미리보기가 없을 때">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 240 }}>
                <Card selected title="회의록" description="참석자와 결정한 것" />
                <Card selected={false} title="주간 보고" description="한 일과 할 일" />
              </div>
            </DemoCol>
          </DemoRow>
        </div>
      </DemoSurface>

      <H2>Case</H2>
      <p>종류별 카드를 따로 만들지 않아요. 같은 Card 에 내용만 바꿔 넣어 아래 다섯 가지를 만들어요.</p>
      <CaseList>
        {CARD_CASES.map((c) => (
          <CaseBlock key={c.n} badge={c.n} title={c.title} sub={c.desc}>
            <div inert aria-hidden="true" style={caseGrid}>
              {CASE_PREVIEW[c.key]}
            </div>
          </CaseBlock>
        ))}
        <CaseBlock badge="!" tone="caution" title="이럴 땐 Card 를 쓰지 마세요">
          <ul>
            {CARD_ANTI_CASES.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </CaseBlock>
      </CaseList>

      <H2>Guidelines</H2>
      <UsageGrid do={[...CARD_USAGE.do]} dont={[...CARD_USAGE.dont]} />

      <H3>배치</H3>
      <ul>
        {CARD_LAYOUT.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>

      <H3>글 쓰기</H3>
      <ul>
        {CARD_WRITING.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

const caseGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginTop: 16, textAlign: 'left' } as const;
const muted = { fontSize: 13, color: 'var(--color-label-alternative)' } as const;
const rowPad = { paddingInline: 20 } as const;

/** Case 견본 — 실물 Card. 문구는 피그마 시안 보드(작업중 'Card 시안 · 2026-10-29')와 같다 */
const CASE_PREVIEW: Record<(typeof CARD_CASES)[number]['key'], ReactNode> = {
  file: (
    <>
      <Card media={<DocThumb kind="slide" />} isNew title="하반기 사업 계획.pptx" description="김하늘 · 10분 전" action={more} />
      <Card media={<DocThumb kind="sheet" />} title="2분기 매출 정리.xlsx" description="박서준 · 어제" action={more} />
      <Card media={<DocThumb kind="doc" />} title="서비스 이용 약관.docx" description="이도윤 · 3일 전" action={more} />
    </>
  ),
  stat: (
    <>
      <Card>
        <span style={muted}>이번 달 만든 문서</span>
        <strong style={{ fontSize: 28, lineHeight: 1.4, margin: '4px 0 8px' }}>1,284</strong>
        <span style={{ fontSize: 13, color: 'var(--color-state-success)' }}>▲ 12% <span style={{ color: 'var(--color-label-assistive)' }}>지난달보다</span></span>
      </Card>
      <Card>
        <span style={muted}>결재 대기</span>
        <strong style={{ fontSize: 28, lineHeight: 1.4, margin: '4px 0 8px' }}>7건</strong>
        <span style={{ fontSize: 13, color: 'var(--color-label-assistive)' }}>오늘 들어온 문서 3건</span>
      </Card>
      <Card>
        <span style={muted}>저장 공간</span>
        <strong style={{ fontSize: 28, lineHeight: 1.4, margin: '4px 0 12px' }}>68%</strong>
        <ProgressBar type="determinate" value={68} aria-label="저장 공간" />
      </Card>
    </>
  ),
  list: (
    <div style={{ gridColumn: '1 / -1', maxWidth: 480 }}>
      <Card title="결재 대기" isNew description="내가 승인할 문서가 4건 있어요" action={<Button variant="default" size={24}>전체 보기</Button>} flush>
        <ListRow title="출장비 정산서" description="김하늘 · 오늘 09:12" chevron style={rowPad} />
        <ListRow title="11월 장비 구매 요청" description="박서준 · 어제" chevron style={rowPad} />
        <ListRow title="신규 입사자 계정 발급" description="이도윤 · 10월 27일" chevron style={rowPad} />
      </Card>
    </div>
  ),
  select: (
    <>
      <Card media={<DocThumb kind="doc" chip={false} />} selected={false} title="빈 문서" description="아무것도 없이 시작해요" />
      <Card media={<DocThumb kind="pdf" chip={false} />} selected title="회의록" description="참석자, 안건, 결정한 것" />
      <Card media={<DocThumb kind="slide" chip={false} />} selected={false} title="주간 보고" description="한 일과 할 일을 정리해요" />
    </>
  ),
  notice: (
    <div style={{ gridColumn: '1 / -1', maxWidth: 480 }}>
      <Card
        title="시스템 점검 안내"
        badge={<StatusBadge tone="warning">예정</StatusBadge>}
        description="11월 2일(일) 새벽 2시부터 4시간 동안 저장과 공유가 잠시 멈춰요."
        footer={
          <>
            <span>운영팀 · 10월 28일</span>
            <Button variant="default" size={32}>자세히 보기</Button>
          </>
        }
      />
    </div>
  ),
};

export function CardSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <SpecTable
        caption="Card 치수와 색상"
        columns={[
          { key: 'prop', header: '속성', width: '22%' },
          { key: 'value', header: '값', width: '44%' },
          { key: 'desc', header: '설명', width: '34%' },
        ]}
        rows={CARD_SPEC.map((r) => ({ prop: r.prop, value: <SpecVal>{r.value}</SpecVal>, desc: r.desc }))}
      />
      <ImplementationNotes items={[...CARD_CODE_RULES]} />
    </>
  );
}
