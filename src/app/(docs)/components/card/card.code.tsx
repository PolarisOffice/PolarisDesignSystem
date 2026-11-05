import { Button, Card, IconButton, ListRow, MoreIcon, ProgressBar, StatusBadge } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import DocThumb from '@/components/docs/DocThumb';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { Button, Card, IconButton, ListRow, MoreIcon, ProgressBar, StatusBadge } from '${PDS_PACKAGE}';`;
const more = <IconButton size={28} icon={<MoreIcon size={18} />} aria-label="더보기" />;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 240px)', gap: 16 } as const;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'file',
    title: '파일 카드',
    desc: '미리보기가 있는 카드예요. New 는 미리보기 오른쪽 위에 떠요. 오른쪽 위에는 더보기 하나를 둬요.',
    previewName: 'Card',
    code: `${IMPORT}

<Card
  media={<img src={file.thumbnail} alt="" />}
  isNew
  title="하반기 사업 계획.pptx"
  description="김하늘 · 10분 전"
  action={<IconButton size={28} icon={<MoreIcon size={18} />} aria-label="더보기" onClick={openMenu} />}
/>`,
    preview: (
      <DemoRow>
        <div style={grid}>
          <Card media={<DocThumb kind="slide" />} isNew title="하반기 사업 계획.pptx" description="김하늘 · 10분 전" action={more} />
          <Card media={<DocThumb kind="sheet" />} title="2분기 매출 정리.xlsx" description="박서준 · 어제" action={more} />
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'list',
    title: '목록 카드',
    desc: '목록은 flush 로 좌우 여백 없이 꽉 채우고, 행 글자를 제목과 같은 줄에 맞춰요. 미리보기가 없으니 New 는 제목 옆에 붙어요.',
    previewName: 'Card',
    code: `${IMPORT}

<Card title="결재 대기" isNew description="내가 승인할 문서가 4건 있어요" action={<Button variant="default" size={24}>전체 보기</Button>} flush>
  <ListRow title="출장비 정산서" description="김하늘 · 오늘 09:12" chevron onClick={open} style={{ paddingInline: 20 }} />
  <ListRow title="11월 장비 구매 요청" description="박서준 · 어제" chevron onClick={open} style={{ paddingInline: 20 }} />
</Card>`,
    preview: (
      <DemoRow>
        <Card style={{ width: 420 }} title="결재 대기" isNew description="내가 승인할 문서가 4건 있어요" action={<Button variant="default" size={24}>전체 보기</Button>} flush>
          <ListRow title="출장비 정산서" description="김하늘 · 오늘 09:12" chevron style={{ paddingInline: 20 }} />
          <ListRow title="11월 장비 구매 요청" description="박서준 · 어제" chevron style={{ paddingInline: 20 }} />
        </Card>
      </DemoRow>
    ),
  },
  {
    id: 'stat',
    title: '숫자 타일',
    desc: 'title 을 주지 않으면 머리 영역 없이 내용만 그려요.',
    previewName: 'Card',
    code: `${IMPORT}

<Card>
  <span style={{ color: 'var(--color-label-alternative)' }}>저장 공간</span>
  <strong style={{ fontSize: 28, margin: '8px 0 12px' }}>68%</strong>
  <ProgressBar type="determinate" value={68} aria-label="저장 공간" />
</Card>`,
    preview: (
      <DemoRow>
        <Card style={{ width: 240 }}>
          <span style={{ color: 'var(--color-label-alternative)' }}>저장 공간</span>
          <strong style={{ fontSize: 28, lineHeight: 1.4, margin: '8px 0 12px' }}>68%</strong>
          <ProgressBar type="determinate" value={68} aria-label="저장 공간" />
        </Card>
      </DemoRow>
    ),
  },
  {
    id: 'select',
    title: '고르는 카드',
    desc: 'selected 와 onClick 을 함께 줘요. 체크는 미리보기가 있으면 왼쪽 위, 없으면 오른쪽 위예요. 고르는 카드에는 action 을 두지 않아요.',
    previewName: 'Card',
    code: `${IMPORT}

<Card media={<img src={template.thumbnail} alt="" />} selected={picked === 'minutes'} onClick={() => setPicked('minutes')} title="회의록" description="참석자와 결정한 것" />
<Card selected={picked === 'weekly'} onClick={() => setPicked('weekly')} title="주간 보고" description="한 일과 할 일" />`,
    preview: (
      <DemoRow>
        <div style={grid}>
          <Card media={<DocThumb kind="doc" chip={false} />} selected title="회의록" description="참석자와 결정한 것" />
          <Card media={<DocThumb kind="pdf" chip={false} />} selected={false} title="제안서" description="배경과 일정, 비용" />
          <Card selected title="주간 보고" description="한 일과 할 일" />
          <Card selected={false} title="빈 문서" description="아무것도 없이 시작" />
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'notice',
    title: '공지 카드',
    desc: '상태는 제목 옆 badge 에 StatusBadge 로 둬요. footer 는 왼쪽 정보와 오른쪽 버튼 하나를 양끝으로 놓아요.',
    previewName: 'Card',
    code: `${IMPORT}

<Card
  title="시스템 점검 안내"
  badge={<StatusBadge tone="warning">예정</StatusBadge>}
  description="11월 2일(일) 새벽 2시부터 4시간 동안 저장과 공유가 잠시 멈춰요."
  footer={<><span>운영팀 · 10월 28일</span><Button variant="default" size={32}>자세히 보기</Button></>}
/>`,
    preview: (
      <DemoRow>
        <Card
          style={{ width: 420 }}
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
      </DemoRow>
    ),
  },
];

export default function CardCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
