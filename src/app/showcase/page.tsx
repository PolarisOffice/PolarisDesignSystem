'use client';

import { useState } from 'react';

import {
  ActionBar,
  Badge,
  PillBadge,
  ListRow,
  Gnb,
  Lnb,
  StatusBadge,
  UserIcon,
  Button,
  Checkbox,
  Container,
  FormField,
  Inline,
  PageHeader,
  Stack,
  Textarea,
  Menu,
  Credit,
  Dim,
  InputField,
  MenuItem,
  Popup,
  ProgressBar,
  ProgressCircle,
  Radio,
  SegmentControl,
  Select,
  Skeleton,
  Table,
  Tabs,
  Toast,
  Toggle,
  Tooltip,
} from '@polarisoffice/pds-react';
import '@polarisoffice/pds-react/tokens.css';

import { DarkStage, Row, Section } from './parts';

import type { ButtonSize, ButtonVariant } from '@polarisoffice/pds-react';

/**
 * 패키지 컴포넌트 전수 쇼케이스 — 디자이너·담당자 공유용.
 *
 * 가이드 페이지는 DESIGN.md 를 거쳐 렌더되므로 변형이 스펙 맵 축에 묶인다.
 * 여기서는 패키지에서 직접 import 해 **Figma 의 변형을 그대로 펼친다**.
 * 문구도 Figma 견본을 그대로 쓴다(버튼 / Text / title …).
 */
const VARIANTS: ButtonVariant[] = [
  'primary', 'default', 'ai', 'sub', 'gray', 'black', 'delete', 'ghost', 'blackGhost', 'deleteGhost',
];
const SIZES: ButtonSize[] = [64, 54, 48, 40, 32, 24];

type Row = { a: string; b: string; c: string };

const OPTIONS = [
  { value: 'a', label: 'Text' },
  { value: 'b', label: 'Text' },
  { value: 'c', label: 'Text' },
  { value: 'd', label: 'Text' },
  { value: 'e', label: 'Text' },
];

export default function Showcase() {
  const [tab, setTab] = useState('a');
  const [tab2, setTab2] = useState('a');
  const [seg, setSeg] = useState('a');
  const [seg2, setSeg2] = useState('a');
  const [seg3, setSeg3] = useState('a');
  const [sel, setSel] = useState<Record<string, string | undefined>>({});
  const [menu, setMenu] = useState('a');
  const [chk, setChk] = useState(false);
  const [rad, setRad] = useState('a');
  const [tg1, setTg1] = useState(false);
  const [tg2, setTg2] = useState(true);
  const [tg3, setTg3] = useState(true);
  const [popup, setPopup] = useState<null | 'one' | 'two'>(null);
  const [toast, setToast] = useState<null | 'success' | 'error'>(null);

  return (
    <div style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 24px 120px' }}>
      <header style={{ marginBottom: 40 }}>
        <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700, letterSpacing: '-0.5px' }}>
          Polaris Design System — 패키지 컴포넌트
        </h1>
        <p style={{ margin: '10px 0 0', fontSize: 14, color: 'var(--color-label-neutral)', lineHeight: 1.6 }}>
          <code style={{ fontFamily: 'ui-monospace, Menlo, monospace' }}>@polarisoffice/pds-react</code> 에서 직접
          가져와 렌더한 것입니다. 치수·색은 Figma 실측이고, 견본 문구도 Figma 그대로입니다.
        </p>
      </header>

      <Section title="Button" note="Type 10종 × Size 6종. hover 는 마우스를 올려 확인합니다.">
        {SIZES.map((s) => (
          <Row key={s} label={`size ${s}`}>
            {VARIANTS.slice(0, 7).map((v) => (
              <Button key={v} variant={v} size={s}>버튼</Button>
            ))}
          </Row>
        ))}
        <Row label="ghost">
          {(['ghost', 'blackGhost', 'deleteGhost'] as ButtonVariant[]).map((v) => (
            <Button key={v} variant={v} size={48}>버튼</Button>
          ))}
        </Row>
        <Row label="disabled">
          <Button variant="primary" size={48} disabled>버튼</Button>
          <Button variant="default" size={48} disabled>버튼</Button>
        </Row>
        <Row label="loading">
          <Button variant="primary" size={48} loading>버튼</Button>
        </Row>
      </Section>

      <Section title="Input" note="Status 4종이 하나의 배치에서 파생됩니다 — 제목은 필드 안 상단으로 올라옵니다.">
        <Row label="default" align="start"><div style={{ width: 398 }}><InputField label="title" placeholder="placholder" fullWidth /></div></Row>
        <Row label="filled" align="start"><div style={{ width: 398 }}><InputField label="title" defaultValue="Text" fullWidth /></div></Row>
        <Row label="error" align="start"><div style={{ width: 398 }}><InputField label="title" defaultValue="Text" error="Error text" fullWidth /></div></Row>
        <Row label="password" align="start"><div style={{ width: 398 }}><InputField label="title" defaultValue="secret" revealToggle fullWidth /></div></Row>
        <Row label="disabled" align="start"><div style={{ width: 398 }}><InputField label="title" defaultValue="Text" disabled fullWidth /></div></Row>
        {/* 2.0.0 — 52(xl)은 칸 안 제목 로그인형, 48(lg)은 Button 48 과 한 줄 */}
        <Row label="lg 48" align="start">
          <div data-showcase="input-lg" style={{ width: 398 }}><InputField size="lg" placeholder="placholder" fullWidth /></div>
          <Button size={48}>버튼</Button>
        </Row>
      </Section>

      <Section title="Toggle" note="켜짐/꺼짐 상태를 즉시 전환할 때 사용">
        <Row label="off / on">
          <Toggle checked={tg1} onChange={setTg1} aria-label="토글 1" />
          <Toggle checked={tg2} onChange={setTg2} aria-label="토글 2" />
          <Toggle checked size="sm" aria-label="작은 토글" />
        </Row>
        <Row label="labelled"><Toggle checked={tg3} onChange={setTg3} label="Text" aria-label="토글 3" /></Row>
        <Row label="disabled"><Toggle checked={false} onChange={() => {}} disabled aria-label="토글 4" /></Row>
      </Section>

      <Section title="Checkbox / Radio" note="다중 선택은 Checkbox, 단일 선택은 Radio">
        <Row label="checkbox">
          <Checkbox checked={chk} onChange={setChk} />
          <Checkbox checked />
          <Checkbox indeterminate />
          <Checkbox checked tone="ai" />
          <Checkbox checked disabled />
          <Checkbox checked={chk} onChange={setChk} label="Text" />
        </Row>
        <Row label="radio">
          <Radio name="sc" value="a" checked={rad === 'a'} onChange={() => setRad('a')} />
          <Radio name="sc" value="b" checked={rad === 'b'} onChange={() => setRad('b')} />
          <Radio name="sc2" value="c" checked tone="ai" onChange={() => {}} />
          <Radio name="sc3" value="d" checked disabled onChange={() => {}} />
          <Radio name="sc" value="e" checked={rad === 'e'} onChange={() => setRad('e')} label="Text" />
        </Row>
      </Section>

      <Section title="Tab" note="페이지 또는 카테고리가 이동할 때 사용">
        <Row label="primary" align="start">
          <div style={{ width: 360 }}>
            <Tabs value={tab} onChange={setTab} variant="primary" items={OPTIONS.slice(0, 3)} />
          </div>
        </Row>
        <Row label="secondary" align="start">
          <div style={{ width: 360 }}>
            <Tabs value={tab2} onChange={setTab2} variant="secondary" items={OPTIONS.slice(0, 3)} />
          </div>
        </Row>
        <Row label="secondary · 숫자" align="start">
          <Tabs variant="secondary" layout="hug" defaultValue="a"
            items={[{ value: 'a', label: 'Text', count: '24' }, { value: 'b', label: 'Text', count: '18' }]} />
        </Row>
        <Row label="secondary · small" align="start">
          <Tabs variant="secondary" size="small" layout="hug" defaultValue="a"
            items={[{ value: 'a', label: 'Text', count: '24' }, { value: 'b', label: 'Text', count: '18' }]} />
        </Row>
      </Section>

      <Section title="Segment" note="선택 또는 필터링하는 컨트롤 영역에서 사용">
        <Row label="pill">
          <SegmentControl value={seg} onChange={setSeg} variant="pill"
            items={[{ value: 'a', label: 'Text', count: 'num' }, { value: 'b', label: 'Text', count: 'num' }]} />
        </Row>
        <Row label="filled">
          <SegmentControl value={seg2} onChange={setSeg2} variant="filled" items={OPTIONS.slice(0, 2)} />
        </Row>
        <Row label="outlined">
          <SegmentControl value={seg3} onChange={setSeg3} variant="outlined" items={OPTIONS.slice(0, 2)} />
        </Row>
        <Row label="pill · large">
          <SegmentControl value={seg} onChange={setSeg} variant="pill" size="lg"
            items={[{ value: 'a', label: 'Text', count: 'num' }, { value: 'b', label: 'Text', count: 'num' }]} />
        </Row>
        <Row label="filled · large">
          <SegmentControl value={seg2} onChange={setSeg2} variant="filled" size="lg" items={OPTIONS.slice(0, 2)} />
        </Row>
        <Row label="outlined · large">
          <SegmentControl value={seg3} onChange={setSeg3} variant="outlined" size="lg" items={OPTIONS.slice(0, 2)} />
        </Row>
        <Row label="pill · small">
          <SegmentControl value={seg} onChange={setSeg} variant="pill" size="sm"
            items={[{ value: 'a', label: 'Text', count: 'num' }, { value: 'b', label: 'Text', count: 'num' }]} />
        </Row>
        <Row label="filled · small">
          <SegmentControl value={seg2} onChange={setSeg2} variant="filled" size="sm" items={OPTIONS.slice(0, 2)} />
        </Row>
        <Row label="outlined · small">
          <SegmentControl value={seg3} onChange={setSeg3} variant="outlined" size="sm" items={OPTIONS.slice(0, 2)} />
        </Row>
      </Section>

      <Section title="Select" note="옵션이 5개 이상일 때 사용. 눌러서 메뉴를 열어보세요.">
        {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((s) => (
          <Row key={s} label={s} align="start">
            <div style={{ width: 312 }}>
              <Select size={s} options={OPTIONS} value={sel[s]} onChange={(v) => setSel((p) => ({ ...p, [s]: v }))} />
            </div>
          </Row>
        ))}
      </Section>

      <Section title="Menu Item / Context Menu" note="base는 fill로 두고, 전체 width를 조절하여 사용">
        <Row label="menu" align="start">
          <Menu width={152}>
            <MenuItem label="Text" selected={menu === 'a'} onClick={() => setMenu('a')} />
            <MenuItem label="Text" selected={menu === 'b'} onClick={() => setMenu('b')} />
            <MenuItem label="Text" hasSubmenu hideCheck />
            <MenuItem label="Text" disabled hideCheck />
          </Menu>
        </Row>
      </Section>

      <Section title="Badge / Credit" note="Badge 는 읽기만 하는 라벨(2.0.0, 누를 수 없음), Credit 은 AI 크레딧 잔량">
        <Row label="md · sm">
          <div data-showcase="badge" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Badge>Text</Badge>
            <Badge size="sm">Text</Badge>
          </div>
        </Row>
        <Row label="tone">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge tone="neutral" size="sm">현재</Badge>
            <Badge tone="red" size="sm">New</Badge>
            <Badge tone="blue" size="sm">Update</Badge>
            <Badge tone="green" size="sm">완료</Badge>
            <Badge tone="orange" size="sm">점검 중</Badge>
            <Badge tone="purple" size="sm">베타</Badge>
            <Badge tone="red" size="xs">N</Badge>
            <Badge tone="blue" size="xs">U</Badge>
          </div>
        </Row>
        <Row label="pill">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <PillBadge size="lg">New</PillBadge>
            <PillBadge>New</PillBadge>
            <PillBadge size="sm">New</PillBadge>
            <PillBadge tone="blue">Update</PillBadge>
            <PillBadge tone="green">완료</PillBadge>
            <PillBadge tone="orange">점검</PillBadge>
            <PillBadge tone="purple">AI</PillBadge>
            <PillBadge tone="neutral">종료</PillBadge>
            <PillBadge size="xs">N</PillBadge>
            <PillBadge size="xs" tone="blue">3</PillBadge>
            <PillBadge size="xs" tone="neutral">12</PillBadge>
          </div>
        </Row>
        <Row label="credit">
          <Credit value={10} />
          <Credit value={10} available={false} />
        </Row>
      </Section>

      <Section title="Table" note="padding은 최소 24/12를 유지하며 그 이상 너비 조절은 콘텐츠의 길이를 고려하여 설정한다.">
        <Table<Row>
          columns={[
            { key: 'a', header: '제목' },
            { key: 'b', header: '제목' },
            { key: 'c', header: '제목' },
          ]}
          rows={[
            { a: '내용', b: '내용', c: '내용' },
            { a: '내용', b: '내용', c: '내용' },
          ]}
        />
      </Section>

      <Section title="Tooltip" note="강조하고자 하는 요소에서 8px 상단 노출. 마우스를 올리면 600ms 뒤 뜹니다.">
        <Row label="placement">
          {(['top', 'bottom', 'left', 'right'] as const).map((pl) => (
            <Tooltip key={pl} content="Text" placement={pl}>
              <Button variant="default" size={40}>{pl}</Button>
            </Tooltip>
          ))}
        </Row>
        <Row label="열린 상태">
          <Tooltip content="Text" placement="top" open>
            <Button variant="default" size={40}>항상 열림</Button>
          </Tooltip>
        </Row>
      </Section>

      <Section title="Toast" note="노출 위치는 상,하 50px 여백을 두고 노출">
        <Row label="열기">
          <Button variant="default" size={40} onClick={() => setToast('success')}>성공</Button>
          <Button variant="default" size={40} onClick={() => setToast('error')}>실패</Button>
        </Row>
      </Section>

      <Section title="Popup" note="확인·선택이 꼭 필요할 때만. 버튼은 최대 2개.">
        <Row label="열기">
          <Button variant="default" size={40} onClick={() => setPopup('one')}>ONE BTN</Button>
          <Button variant="default" size={40} onClick={() => setPopup('two')}>TWO BTN</Button>
        </Row>
      </Section>

      <Section title="Loading" note="ProgressCircle 4크기 · ProgressBar 2종 · Skeleton 3모양. 버튼 안 스피너는 loading 으로 켠다.">
        <Row label="ProgressCircle">
          <ProgressCircle size={18} />
          <ProgressCircle size={24} />
          <ProgressCircle size={32} />
          <ProgressCircle size={48} />
        </Row>
        <Row label="버튼 안">
          <Button variant="primary" size={40} loading>저장중</Button>
          {/* 라벨 없이 스피너만 — 버튼 폭은 라벨이 있을 때 그대로 둔다 */}
          <Button variant="primary" size={40} loading aria-label="저장중" style={{ width: 79 }} />
        </Row>
        <Row label="ProgressBar" align="start">
          <div style={{ width: 240 }}><ProgressBar /></div>
          <div style={{ width: 240 }}><ProgressBar type="determinate" value={60} /></div>
        </Row>
        <Row label="Skeleton" align="start">
          <Skeleton />
          <Skeleton shape="circle" />
          <Skeleton shape="text" />
        </Row>
      </Section>

      <Section title="Dim" note="loading=True / loading=false">
        <Row label="변형" align="start">
          <DarkStage><Dim loading /></DarkStage>
          <DarkStage><Dim loading={false} /></DarkStage>
        </Row>
      </Section>

      {/* 2026-10-26 신설 — Input 대조(verify-figma)가 첫 입력칸을 잡으므로 Input 섹션 뒤(여기)에 둔다 */}
      <Section title="Page Header" note="화면 맨 위 제목 영역. page = Heading2 24, section = Heading3 20. 버튼은 아래쪽 정렬, 주요 버튼은 하나.">
        <div data-showcase="page-header" style={{ width: '100%' }}>
          <Stack gap="3xl">
            <PageHeader title="사용자 관리" description="회사 구성원의 권한과 사용량을 관리해요."
              actions={<><Button variant="default" size={40}>내보내기</Button><Button size={40}>구성원 추가</Button></>} />
            <PageHeader level="section" title="최근 활동" description="지난 7일 동안의 변경 내역이에요."
              actions={<Button variant="default" size={32}>전체 보기</Button>} />
          </Stack>
        </div>
      </Section>

      <Section title="Form Field / Textarea" note="FormField 는 제목·필수 표시·입력칸·도움말을 묶는다. 오류 문구는 FormField 가, 입력칸은 테두리만. Textarea 는 최소 128, 내용이 길면 늘어난다.">
        <div data-showcase="form-field" style={{ width: '100%' }}>
          <Inline gap="lg" align="start">
            <FormField label="이름" required helper="실명으로 적어 주세요." style={{ width: 280 }}>
              <InputField size="md" placeholder="홍길동" />
            </FormField>
            <FormField label="이메일" required error="이메일 형식이 아니에요." style={{ width: 280 }}>
              <InputField size="md" defaultValue="name@" />
            </FormField>
            <FormField label="요청 내용" helper="어디에 쓰려는지 함께 알려 주세요." style={{ width: 280 }}>
              <Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount />
            </FormField>
          </Inline>
        </div>
        <Row label="Textarea" align="start">
          <div data-showcase="textarea" style={{ width: 280 }}><Textarea placeholder="내용을 입력하세요" maxLength={2000} showCount /></div>
          <div style={{ width: 280 }}><Textarea invalid placeholder="내용을 입력하세요" /></div>
          <div style={{ width: 280 }}><Textarea disabled placeholder="내용을 입력하세요" /></div>
        </Row>
      </Section>

      <Section title="Stack / Inline / Container" note="코드 전용 레이아웃 부품. 간격은 spacing 토큰 이름, 폭은 sm 720 · md 960 · lg 1200.">
        <Container size="sm" style={{ border: '1px dashed var(--color-line-normal)' }}>
          <Stack gap="lg">
            <Inline gap="2xs"><Button size={32}>주요</Button><Button variant="default" size={32}>보조</Button></Inline>
            <Inline justify="between"><span>왼쪽</span><span>오른쪽</span></Inline>
          </Stack>
        </Container>
      </Section>

      <Section title="Status Badge / List Row / Action Bar" note="2.0.0 신설. Status Badge 는 상태 표시(누를 수 없음), List Row 는 목록·설정의 한 줄(최소 56), Action Bar 는 폼 아래 버튼 줄(데스크톱 40 · 모바일 48).">
        <Row label="Status Badge" align="start">
          <div data-showcase="status-badge" style={{ display: 'flex', gap: 8 }}>
            <StatusBadge>대기</StatusBadge>
            <StatusBadge tone="info">안내</StatusBadge>
            <StatusBadge tone="success">완료</StatusBadge>
            <StatusBadge tone="warning">확인 필요</StatusBadge>
            <StatusBadge tone="error">오류</StatusBadge>
          </div>
        </Row>
        <Row label="List Row" align="start">
          <div data-showcase="list-row" style={{ width: 560, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' }}>
            <ListRow leading={<UserIcon size={24} />} title="계정" description="이름과 이메일을 바꿔요" chevron onClick={() => {}} />
            <ListRow title="언어" trailing="한국어" />
            <ListRow title="알림 받기" trailing={<Toggle checked aria-label="알림 받기" onChange={() => {}} />} />
            <ListRow title="비밀번호" description="마지막 변경 3개월 전" trailing={<Button variant="default" size={32}>변경</Button>} />
          </div>
        </Row>
        <Row label="GNB" align="start">
          <div data-showcase="gnb" style={{ width: 1000 }}>
            <Gnb sticky={false} brand="업무 지원" items={[{ label: '홈' }, { label: '신청', active: true }, { label: '결재' }, { label: '관리' }]} />
          </div>
        </Row>
        <Row label="LNB" align="start">
          <div style={{ display: 'flex', gap: 24, height: 320 }}>
            {(['text', 'icon', 'rail'] as const).map((t) => (
              <div key={t} data-showcase={`lnb-${t}`} style={{ border: '1px solid var(--color-line-neutral)' }}>
                <Lnb
                  variant={t === 'text' ? 'text' : 'icon'}
                  collapsed={t === 'rail'}
                  sections={[
                    { label: '신청', items: [{ label: '휴가 신청', icon: <UserIcon /> }, { label: '장비 대여', icon: <UserIcon />, active: true }] },
                    { label: '관리', items: [{ label: '설정', icon: <UserIcon /> }] },
                  ]}
                />
              </div>
            ))}
          </div>
        </Row>
        <Row label="Action Bar" align="start">
          <div data-showcase="action-bar" style={{ width: 720 }}>
            <ActionBar message="저장하지 않은 변경이 있어요">
              <Button variant="default">취소</Button>
              <Button>저장</Button>
            </ActionBar>
          </div>
        </Row>
      </Section>

      {toast && (
        <Toast type={toast} onClose={() => setToast(null)}
          message={toast === 'success' ? '성공 메세지를 전달하는 토스트 팝업입니다.' : '실패 메세지를 전달하는 토스트 팝업입니다.'} />
      )}
      {popup === 'one' && (
        <Popup title="Title" onClose={() => setPopup(null)} closable={false}
          footer={<Button variant="primary" size={48} onClick={() => setPopup(null)}>버튼</Button>}>
          Body
        </Popup>
      )}
      {popup === 'two' && (
        <Popup title="Title" onClose={() => setPopup(null)}
          footer={
            <>
              <Button variant="default" size={48} onClick={() => setPopup(null)}>버튼</Button>
              <Button variant="primary" size={48} onClick={() => setPopup(null)}>버튼</Button>
            </>
          }>
          Body
        </Popup>
      )}
    </div>
  );
}
