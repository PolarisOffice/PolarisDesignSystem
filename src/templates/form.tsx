'use client';

import { useState } from 'react';
import {
  AppShell,
  Button,
  DatePicker,
  FormField,
  Gnb,
  IconButton,
  InputField,
  SearchIcon,
  SegmentControl,
  Select,
  Textarea,
  UserIcon,
  type DateRange,
  FormTemplate,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 입력 폼
 * 여러 칸을 채워 한 번에 보내는 화면(신청서 · 등록). 옆에는 지금까지 고른 내용을 요약한다.
 * 화면 틀 1(GNB 가운데 메뉴). 데이터는 지어낸 견본이다.
 */

const DEVICES = [
  { value: 'laptop', label: '노트북' },
  { value: 'monitor', label: '모니터' },
  { value: 'tablet', label: '태블릿' },
];
const DEVICE_LABEL: Record<string, string> = Object.fromEntries(DEVICES.map((d) => [d.value, d.label]));

export type FormTemplateState = 'ready' | 'error';

export default function FormScreen({ state = 'ready' }: { state?: FormTemplateState }) {
  const showErrors = state === 'error';
  const [device, setDevice] = useState(showErrors ? '' : 'laptop');
  const [period, setPeriod] = useState<DateRange>({ start: null, end: null });
  const [pickup, setPickup] = useState('office');
  const [reason, setReason] = useState('');
  const [phone, setPhone] = useState(showErrors ? '010-12' : '');

  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>업무 지원</span>}
          items={[
            { label: '홈', href: '#' },
            { label: '신청', href: '#', active: true },
            { label: '결재', href: '#' },
            { label: '관리', href: '#' },
          ]}
          actions={
            <>
              <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
            </>
          }
        />
      }
    >
      <FormTemplate
        title="장비 대여 신청"
        description="필요한 장비와 기간을 적어 주세요. 팀장 승인 뒤 받을 수 있어요."
        sections={[
          {
            title: '대여 정보',
            children: (
              <>
                <FormField label="장비" required error={showErrors && !device ? '장비를 골라 주세요.' : undefined}>
                  <Select options={DEVICES} value={device} onChange={setDevice} placeholder="장비를 고르세요" width="100%" />
                </FormField>
                <FormField label="대여 기간" required helper="최대 30일까지 빌릴 수 있어요.">
                  <DatePicker mode="range" value={period} onChange={setPeriod} presets={false} width="100%" />
                </FormField>
                <FormField label="받는 곳">
                  <SegmentControl variant="outlined" layout="hug" value={pickup} onChange={setPickup} items={[{ value: 'office', label: '사무실' }, { value: 'delivery', label: '택배' }]} />
                </FormField>
              </>
            ),
          },
          {
            title: '연락처와 사유',
            children: (
              <>
                <FormField label="연락처" required helper="받을 때 연락드려요." error={showErrors ? '전화번호 형식이 아니에요.' : undefined}>
                  <InputField placeholder="010-0000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} fullWidth />
                </FormField>
                <FormField label="사유">
                  <Textarea placeholder="어디에 쓰는지 적어 주세요." maxLength={300} showCount value={reason} onChange={(e) => setReason(e.target.value)} fullWidth />
                </FormField>
              </>
            ),
          },
        ]}
        actions={
          <>
            <Button variant="default">취소</Button>
            <Button>신청하기</Button>
          </>
        }
        actionMessage={showErrors ? '고쳐야 할 칸이 2개 있어요' : undefined}
        side={[
          {
            title: '신청 요약',
            rows: [
              { title: '장비', trailing: DEVICE_LABEL[device] ?? '고르지 않음' },
              { title: '대여 기간', trailing: period.start && period.end ? `${period.start.toLocaleDateString('ko-KR')} ~ ${period.end.toLocaleDateString('ko-KR')}` : '고르지 않음' },
              { title: '받는 곳', trailing: pickup === 'office' ? '사무실' : '택배' },
            ],
          },
        ]}
      />
    </AppShell>
  );
}
