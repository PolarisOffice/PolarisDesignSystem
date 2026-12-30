'use client';

import { useState } from 'react';
import {
  AppShell,
  Button,
  Checkbox,
  DatePicker,
  FileUpload,
  FormField,
  Gnb,
  IconButton,
  InputField,
  Popup,
  Radio,
  RadioGroup,
  SearchIcon,
  SegmentControl,
  Select,
  Stack,
  Textarea,
  UserIcon,
  type DateRange,
  type FileUploadItem,
  FormTemplate,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 입력 폼
 * 여러 칸을 채워 한 번에 보내는 화면(신청서 · 등록). 옆에는 지금까지 고른 내용을 요약한다.
 * 임시 저장해 둔 신청서를 이어 쓰는 견본 — 제목 옆 보조 동작(신청서 삭제 + 확인 팝업), 켜고 끄기는 Checkbox,
 * 첨부는 FileUpload 입력칸형(2.2.0).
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
  const [ret, setRet] = useState('office');
  const [reason, setReason] = useState('');
  const [phone, setPhone] = useState(showErrors ? '010-12' : '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [files, setFiles] = useState<FileUploadItem[]>([{ id: 'plan', name: '12월 고객사 출장 계획서.pdf', size: 1.2 * 1024 * 1024 }]);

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
              <IconButton size={32} aria-label="검색" icon={<SearchIcon />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon />} />
            </>
          }
        />
      }
    >
      <FormTemplate
        title="장비 대여 신청"
        description="임시 저장해 둔 신청서예요. 필요한 장비와 기간을 적어 주세요. 팀장 승인 뒤 받을 수 있어요."
        moreActions={[{ label: '신청서 삭제', onClick: () => setConfirmDelete(true) }]}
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
                {/* 선택지에 설명이 필요해 라디오 — 이름이 짧고 바로 통하는 '받는 곳' 은 세그먼트(Segment 와 Radio 고르기) */}
                <FormField label="반납 방법" helper="대여 기간이 끝나는 날까지 반납해요.">
                  <RadioGroup name="return" value={ret} onChange={setRet}>
                    <Radio value="office" label="사무실 IT 지원 창구에 직접 가져다줘요" />
                    <Radio value="parcel" label="택배로 보내요 (택배비는 회사가 내요)" />
                  </RadioGroup>
                </FormField>
                {/* 저장 버튼으로 보내는 폼이라 켜고 끄기는 Toggle 이 아니라 Checkbox(Toggle 은 누르는 순간 적용) */}
                <FormField label="추가 요청">
                  <Stack gap="xs">
                    <Checkbox label="충전기 · 케이스도 함께 빌려요" description="재고가 있을 때만 같이 드려요." defaultChecked />
                    <Checkbox label="회사 밖에서 써요" description="보안 프로그램을 설치한 뒤 드려요." />
                  </Stack>
                </FormField>
              </>
            ),
          },
          {
            title: '첨부',
            children: (
              // 첨부는 FileUpload 입력칸형 — 형식 · 크기 안내는 FormField 도움말, 고른 파일은 아래 목록(2.2.0)
              <FormField label="대여 이유 문서" helper="출장 계획서처럼 대여 이유를 보여 주는 문서. PDF · 이미지 30MB까지">
                <FileUpload
                  accept=".pdf,image/*"
                  multiple
                  maxSize={30 * 1024 * 1024}
                  files={files}
                  onSelect={(accepted, rejected) =>
                    setFiles((xs) => [
                      ...xs,
                      ...accepted.map((f) => ({ id: `${f.name}-${f.lastModified}`, name: f.name, size: f.size })),
                      ...rejected.map((r) => ({
                        id: `${r.file.name}-${r.file.lastModified}`,
                        name: r.file.name,
                        status: 'error' as const,
                        error: r.reason === 'size' ? '30MB를 넘어 올리지 못했어요.' : 'PDF나 이미지만 올릴 수 있어요.',
                      })),
                    ])
                  }
                  onRemove={(id) => setFiles((xs) => xs.filter((x) => x.id !== id))}
                />
              </FormField>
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
            <Button variant="default">임시 저장</Button>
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
              { title: '반납 방법', trailing: ret === 'office' ? '직접 반납' : '택배 반납' },
              { title: '첨부', trailing: `${files.filter((f) => f.status !== 'error').length}개` },
            ],
          },
        ]}
      />
      <Popup
        open={confirmDelete}
        title="신청서를 삭제할까요?"
        onClose={() => setConfirmDelete(false)}
        footer={
          <>
            <Button variant="default" size={32} onClick={() => setConfirmDelete(false)}>취소</Button>
            <Button variant="delete" size={32} onClick={() => setConfirmDelete(false)}>삭제</Button>
          </>
        }
      >
        임시 저장한 신청서를 지워요. 되돌릴 수 없어요.
      </Popup>
    </AppShell>
  );
}
