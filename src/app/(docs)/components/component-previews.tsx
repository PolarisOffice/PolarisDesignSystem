import type { ReactNode } from 'react';
import {
  ActionBar,
  Button,
  Checkbox,
  Chip,
  DownloadIcon,
  FileUpload,
  FormField,
  Inline,
  InputField,
  ListRow,
  Card,
  Gnb,
  IconButton,
  MoreIcon,
  SearchIcon,
  Lnb,
  PageHeader,
  Badge,
  PillBadge,
  StatusBadge,
  Menu,
  MenuItem,
  ProgressBar,
  ProgressCircle,
  Radio,
  SegmentControl,
  Select,
  Table,
  Tabs,
  Textarea,
  Toast,
  Toggle,
  Tooltip,
} from '@polarisoffice/pds-react';
import { TABLE_SAMPLE_COLUMNS, TABLE_SAMPLE_ROWS } from './table/table.data';
import { ChipFigure } from './chip/chip.demo';
import { DatePickerFigure } from './date-picker/date-picker.demo';
import s from './component-previews.module.css';

/**
 * Component Overview 카드의 실물 프리뷰(2026-09-21) — 전부 패키지 컴포넌트 렌더라 토큰·구현이
 * 바뀌면 카드도 같이 바뀐다. 장식용(PreviewCard 가 aria-hidden·pointer-events 없음으로 감싼다).
 * Popup 만 실물이 아니다 — 진짜 Popup 은 fixed 다이얼로그라 카드에 못 넣어 미니 패널로 그린다.
 * 키 = 카탈로그 slug(components-catalog.ts). 컴포넌트가 늘면 여기에 프리뷰를 하나 더 둔다.
 */
export const COMPONENT_PREVIEWS: Record<string, ReactNode> = {
  loading: (
    <div className={s.row}>
      <ProgressCircle size={24} aria-hidden />
      <div style={{ width: 96 }}>
        <ProgressBar type="determinate" value={64} />
      </div>
    </div>
  ),
  popup: (
    <div className={s.popupMini}>
      <span className={s.popupTitle}>정말 삭제할까요?</span>
      <span className={s.popupBtns}>
        <Button variant="default" size={24}>
          취소
        </Button>
        <Button variant="delete" size={24}>
          삭제
        </Button>
      </span>
    </div>
  ),
  toast: <Toast className={s.toastStatic} message="저장되었습니다." type="success" hideCloseButton />,
  tooltip: (
    <div className={s.tooltipTile}>
      <Tooltip content="다운로드" open>
        <Button variant="gray" size={32} leftIcon={<DownloadIcon size={16} />} aria-label="다운로드" />
      </Tooltip>
    </div>
  ),
  button: (
    <div className={s.row}>
      <Button variant="primary" size={32}>
        확인
      </Button>
      <Button variant="sub" size={32}>
        취소
      </Button>
    </div>
  ),
  'icon-button': (
    <div className={s.row}>
      <IconButton size={32} icon={<SearchIcon />} aria-label="검색" />
      <IconButton variant="filled" size={32} icon={<MoreIcon />} aria-label="더보기" />
    </div>
  ),
  checkbox: (
    <div className={s.row}>
      <Checkbox defaultChecked label="동의" />
      <Checkbox label="선택" />
    </div>
  ),
  radio: (
    <div className={s.row}>
      <Radio checked label="Basic" />
      <Radio label="Pro" />
    </div>
  ),
  input: (
    <div style={{ width: 160 }}>
      <InputField label="이메일" defaultValue="polaris@" />
    </div>
  ),
  'segment-control': (
    <SegmentControl
      variant="filled"
      size="sm"
      defaultValue="a"
      items={[
        { value: 'a', label: '리스트' },
        { value: 'b', label: '그리드' },
      ]}
    />
  ),
  tabs: (
    <Tabs
      layout="hug"
      size="small"
      defaultValue="a"
      items={[
        { value: 'a', label: '전체' },
        { value: 'b', label: '최근' },
      ]}
    />
  ),
  toggle: <Toggle defaultChecked label="알림" />,
  'context-menu': (
    <div className={s.menuTile}>
      <Menu>
        <MenuItem selected>자동 저장</MenuItem>
        <MenuItem>환경 설정</MenuItem>
      </Menu>
    </div>
  ),
  select: (
    <Select
      size="sm"
      width={150}
      value="a"
      options={[
        { value: 'a', label: '문서' },
        { value: 'b', label: '스프레드시트' },
      ]}
    />
  ),
  chip: (
    <div className={s.row}>
      <Chip type="select" selected>
        디자인
      </Chip>
      <ChipFigure remove>팀: 디자인</ChipFigure>
    </div>
  ),
  'date-picker': <DatePickerFigure mode="range" size="sm" open={false} />,
  'file-upload': (
    <div style={{ width: 200 }}>
      <FileUpload />
    </div>
  ),
  'form-field': (
    <div style={{ width: 200 }}>
      <FormField label="이메일" required helper="회사 이메일">
        <InputField size="sm" placeholder="name@company.com" />
      </FormField>
    </div>
  ),
  textarea: (
    <div style={{ width: 200 }}>
      <Textarea placeholder="내용을 입력하세요" style={{ minHeight: 72 }} />
    </div>
  ),
  'page-header': (
    <div style={{ width: 240 }}>
      <PageHeader as="h3" level="section" title="사용자 관리" actions={<Button size={24}>추가</Button>} />
    </div>
  ),
  badge: (
    <Inline gap="2xs">
      <Badge>편집자</Badge>
      <Badge tone="red">New</Badge>
      <PillBadge size="sm">New</PillBadge>
    </Inline>
  ),
  'status-badge': (
    <Inline gap="2xs">
      <StatusBadge tone="success">완료</StatusBadge>
      <StatusBadge tone="error">오류</StatusBadge>
    </Inline>
  ),
  card: <Card style={{ width: 200 }} isNew title="회의록" description="김하늘 · 오늘" />,
  'list-row': (
    <div style={{ width: 220, border: '1px solid var(--color-line-neutral)', borderRadius: 8, overflow: 'hidden' }}>
      <ListRow title="언어" trailing="한국어" />
      <ListRow title="계정" chevron />
    </div>
  ),
  gnb: (
    <div style={{ width: 640, zoom: 0.36, border: '1px solid var(--color-line-neutral)', borderRadius: 16, overflow: 'hidden' }}>
      <Gnb sticky={false} brand="업무 지원" items={[{ label: '홈' }, { label: '신청', active: true }, { label: '결재' }]} />
    </div>
  ),
  lnb: (
    <div style={{ height: 120, border: '1px solid var(--color-line-neutral)', borderRadius: 8, overflow: 'hidden', zoom: 0.8 }}>
      <Lnb sections={[{ items: [{ label: '휴가 신청' }, { label: '장비 대여', active: true }, { label: '설정' }] }]} style={{ width: 180, paddingBlock: 12 }} />
    </div>
  ),
  'action-bar': (
    <div style={{ width: 240 }}>
      <ActionBar>
        <Button variant="default" size={24}>취소</Button>
        <Button size={24}>저장</Button>
      </ActionBar>
    </div>
  ),
  stack: (
    <Inline gap="2xs">
      <Button variant="default" size={24}>취소</Button>
      <Button size={24}>저장</Button>
    </Inline>
  ),
  table: (
    <div className={s.tableTile}>
      <Table columns={TABLE_SAMPLE_COLUMNS} rows={TABLE_SAMPLE_ROWS.slice(0, 2)} />
    </div>
  ),
};
