'use client';

import { useState } from 'react';

import { Calendar, DatePicker, FormField, InputField, type DatePreset, type DateRange } from '@polarisoffice/pds-react';

/**
 * Date Picker 페이지에서 함수 prop·Date 값이 필요한 것들 — 서버 컴포넌트(date-picker.design.tsx ·
 * date-picker.code.tsx)에서 넘기지 않고 여기서 만든다(chip.demo.tsx 와 같은 방식).
 *
 * Design 탭 그림은 오늘을 Figma 와 같은 2026.10.14 로 고정한다 — 그림이 날마다 바뀌지 않게.
 */
const TODAY = new Date(2026, 9, 14);
const RANGE = { start: new Date(2026, 9, 8), end: new Date(2026, 9, 14) };
const DAY = new Date(2026, 9, 20);

/** Design 탭 정지 그림 — 입력칸 아래에 달력이 열린 모습을 펼쳐 그린다(팝오버가 아니라 제자리) */
export function DatePickerFigure({
  mode = 'single',
  open = true,
  size = 'md',
}: {
  mode?: 'single' | 'range';
  open?: boolean;
  size?: 'xl' | 'lg' | 'md' | 'sm' | 'xs';
}) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
      {mode === 'range' ? (
        <DatePicker mode="range" size={size} value={RANGE} today={TODAY} />
      ) : (
        <DatePicker size={size} value={DAY} today={TODAY} />
      )}
      {open && (mode === 'range' ? <Calendar mode="range" value={RANGE} today={TODAY} /> : <Calendar value={DAY} today={TODAY} />)}
    </div>
  );
}

/** Design 탭 Properties — 하루 칸 한 상태만 보여 주는 작은 달력 조각 대신, 패널 하나에 상태가 다 보이게 기간을 건다 */
export function CalendarFigure({ mode = 'single' }: { mode?: 'single' | 'range' }) {
  return mode === 'range' ? <Calendar mode="range" presets={false} value={RANGE} today={TODAY} /> : <Calendar value={DAY} today={TODAY} />;
}

/** Design 탭 Case '직접 입력' — 치는 중 / 다 쳤을 때 / 형식이 틀렸을 때 */
export function DatePickerInputCase() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <DatePicker mode="range" size="md" today={TODAY} />
      <DatePicker mode="range" size="md" value={RANGE} today={TODAY} />
      <DatePicker mode="range" size="md" today={TODAY} error="날짜를 YYYY.MM.DD 형식으로 입력해 주세요." />
    </div>
  );
}

/** Design 탭 Day · Case — 오늘(14일)부터 28일까지만 고를 수 있는 달력. 고른 날은 20일 */
const LIMIT = { minDate: TODAY, maxDate: new Date(2026, 9, 28) };
export function DatePickerLimitFigure({ field = false }: { field?: boolean }) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 4 }}>
      {field && <DatePicker size="md" value={DAY} today={TODAY} {...LIMIT} />}
      <Calendar value={DAY} today={TODAY} {...LIMIT} />
    </div>
  );
}

/* ── Code 탭 살아있는 예제 ─────────────────────────────── */

export function DatePickerSingleDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return <DatePicker value={date} onChange={setDate} label="시작일" />;
}

export function DatePickerRangeDemo() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  return <DatePicker mode="range" size="md" value={range} onChange={setRange} label="조회 기간" />;
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return <Calendar value={date} onChange={setDate} />;
}

/** 폼 안 — 기간 칸을 두 칸 그리드의 한 칸에(전체 폭으로 늘리지 않는다) */
export function DatePickerFormDemo() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, width: '100%', maxWidth: 640 }}>
      <FormField label="일정 이름" required>
        <InputField placeholder="팀 회식" />
      </FormField>
      <FormField label="기간" required helper="일정을 잡을 날짜 범위예요">
        <DatePicker mode="range" value={range} onChange={setRange} presets={FUTURE_PRESETS} />
      </FormField>
    </div>
  );
}

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** 앞으로의 기간 빠른 선택 — 기본 목록(지난 기간 조회용) 대신 */
const FUTURE_PRESETS: DatePreset[] = [
  { label: '앞으로 1주', range: (today) => ({ start: today, end: addDays(today, 6) }) },
  { label: '앞으로 2주', range: (today) => ({ start: today, end: addDays(today, 13) }) },
];

/** 오늘부터 30일 안에서만 — 지난 날과 그 뒤는 눌리지 않는다 */
export function DatePickerLimitDemo() {
  const [date, setDate] = useState<Date | null>(null);
  const [today] = useState(() => new Date());
  return (
    <FormField label="예약일" helper="오늘부터 30일 안에서 골라 주세요" style={{ width: 280, maxWidth: '100%' }}>
      <DatePicker value={date} onChange={setDate} minDate={today} maxDate={addDays(today, 30)} />
    </FormField>
  );
}

export function DatePickerFuturePresetsDemo() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  return <DatePicker mode="range" presets={FUTURE_PRESETS} value={range} onChange={setRange} />;
}
