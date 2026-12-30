import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';
import { CalendarDemo, DatePickerFormDemo, DatePickerFuturePresetsDemo, DatePickerLimitDemo, DatePickerRangeDemo, DatePickerSingleDemo } from './date-picker.demo';

const IMPORT = `import { DatePicker } from '${PDS_PACKAGE}';`;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'single',
    title: 'Single (날짜 하나)',
    desc: 'mode 를 안 주면 날짜 하나를 받아요. value 는 Date 이고, 비우면 null 이에요. 날짜를 누르거나 입력칸에 YYYY.MM.DD 로 치고 칸을 벗어나면(또는 Enter) onChange 가 불려요. 형식이 틀리면 칸 아래에 오류 문구가 떠요. 입력칸 제목·크기·오류 문구는 InputField 와 같아요.',
    previewName: 'DatePicker',
    code: `${IMPORT}
import { useState } from 'react';

const [date, setDate] = useState<Date | null>(null);

<DatePicker value={date} onChange={setDate} label="시작일" />`,
    preview: (
      <DemoRow>
        <DatePickerSingleDemo />
      </DemoRow>
    ),
  },
  {
    id: 'range',
    title: 'Range (기간)',
    desc: 'mode="range" 는 기간을 받아요. value 는 { start, end } 이고, 시작일과 종료일을 차례로 누르면 onChange 가 불려요(종료일이 앞이면 뒤집어요). 입력칸에는 「2026.10.08 ~ 2026.10.14」처럼 ~ 로 이어 쳐요. 달력 왼쪽 빠른 선택(오늘·지난 7일·지난 30일·이번 달)은 기본으로 붙고, 누르는 즉시 정해져요. 목록을 바꾸려면 presets 에 이름(label)과 기간을 돌려주는 함수(range)를 주고(기본 목록에 더할 땐 DEFAULT_DATE_PRESETS 를 펼쳐 써요), 빼려면 presets={false} 예요.',
    previewName: 'DatePicker',
    code: `import { DatePicker, DEFAULT_DATE_PRESETS } from '${PDS_PACKAGE}';
import { useState } from 'react';
import type { DateRange } from '${PDS_PACKAGE}';

const [range, setRange] = useState<DateRange>({ start: null, end: null });

<DatePicker mode="range" size="md" value={range} onChange={setRange} label="조회 기간" />

// 빠른 선택 목록 바꾸기 — 기본 목록 뒤에 '올해'
const presets = [
  ...DEFAULT_DATE_PRESETS,
  { label: '올해', range: (today: Date) => ({ start: new Date(today.getFullYear(), 0, 1), end: today }) },
];
<DatePicker mode="range" presets={presets} value={range} onChange={setRange} />

// 빠른 선택 없이 달력만
<DatePicker mode="range" presets={false} value={range} onChange={setRange} />`,
    preview: (
      <DemoRow>
        <DatePickerRangeDemo />
      </DemoRow>
    ),
  },
  {
    id: 'form',
    title: 'FormField 안',
    desc: '폼에서는 FormField 로 감싸요. 제목은 FormField 가 그리므로 label 을 주지 않고, 크기는 데스크톱 md(40) · 767px 이하 lg(48)이에요. 폭은 칸을 채우니 두 칸 그리드의 한 칸처럼 폼 레이아웃으로 정해요. 날짜를 InputField type="date" 두 개로 받지 않아요.',
    previewName: 'DatePicker',
    code: `import { DatePicker, FormField, InputField } from '${PDS_PACKAGE}';

<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
  <FormField label="일정 이름" required>
    <InputField placeholder="팀 회식" />
  </FormField>
  <FormField label="기간" required helper="일정을 잡을 날짜 범위예요">
    <DatePicker mode="range" value={range} onChange={setRange} presets={presets} />
  </FormField>
</div>`,
    preview: (
      <DemoRow>
        <DatePickerFormDemo />
      </DemoRow>
    ),
  },
  {
    id: 'future-presets',
    title: '앞으로의 기간 빠른 선택',
    desc: '기본 빠른 선택(오늘 · 지난 7일 · 지난 30일 · 이번 달)은 지난 기간 조회용이에요. 일정 잡기처럼 앞으로의 기간을 고르는 화면은 presets 를 바꿔요.',
    previewName: 'DatePicker',
    code: `import { DatePicker } from '${PDS_PACKAGE}';
import type { DatePreset } from '${PDS_PACKAGE}';

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const presets: DatePreset[] = [
  { label: '앞으로 1주', range: (today) => ({ start: today, end: addDays(today, 6) }) },
  { label: '앞으로 2주', range: (today) => ({ start: today, end: addDays(today, 13) }) },
];

<DatePicker mode="range" presets={presets} value={range} onChange={setRange} />`,
    preview: (
      <DemoRow>
        <DatePickerFuturePresetsDemo />
      </DemoRow>
    ),
  },
  {
    id: 'limit',
    title: 'minDate · maxDate (고를 수 있는 날짜)',
    desc: '고를 수 있는 처음과 끝 날짜를 정해요. 그날도 포함하고, 하나만 줘도 돼요. 벗어난 날 · 월 · 연도 · 빠른 선택은 흐려지고 눌리지 않아요. 직접 쳐서 벗어나면 onChange 를 부르지 않고 칸 아래에 고를 수 있는 날짜를 알려 줘요. Calendar 도 같아요.',
    previewName: 'DatePicker',
    code: `import { DatePicker, FormField } from '${PDS_PACKAGE}';

const today = new Date();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

<FormField label="예약일" helper="오늘부터 30일 안에서 골라 주세요">
  <DatePicker value={date} onChange={setDate} minDate={today} maxDate={addDays(today, 30)} />
</FormField>`,
    preview: (
      <DemoRow>
        <DatePickerLimitDemo />
      </DemoRow>
    ),
  },
  {
    id: 'calendar',
    title: 'Calendar',
    desc: '입력칸 없이 달력만 페이지에 펼쳐 둘 때는 Calendar 를 써요. DatePicker 가 띄우는 패널과 같고, mode·value·onChange·presets 도 같아요.',
    previewName: 'Calendar',
    code: `import { Calendar } from '${PDS_PACKAGE}';

<Calendar value={date} onChange={setDate} />`,
    preview: (
      <DemoRow>
        <CalendarDemo />
      </DemoRow>
    ),
  },
];

export default function DatePickerCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
