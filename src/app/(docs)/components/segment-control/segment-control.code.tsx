'use client';

import { useState } from 'react';

import { FormField, SegmentControl } from '@polarisoffice/pds-react';

import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow, DemoCol } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

import { SEG_VARIANTS } from './segment-control.data';

const IMPORT = `import { SegmentControl } from '${PDS_PACKAGE}';`;

const ITEMS = `const items = [
  { value: 'all', label: '전체' },
  { value: 'new', label: '최신' },
  { value: 'hot', label: '인기' },
];`;

const items = [
  { value: 'all', label: '전체' },
  { value: 'new', label: '최신' },
  { value: 'hot', label: '인기' },
];

/** 새 아이콘 세트 check 경로(24 격자, 선 1.5 — 16 으로 줄이면 선도 1 로 같이 줄어든다) */
const check = (size: number) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M18.75 7.5L9.75 16.5L5.25 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ControlledDemo() {
  const [view, setView] = useState('all');
  return <SegmentControl items={items} value={view} onChange={setView} />;
}

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'variant',
    title: 'Variant',
    desc: 'Pill(카테고리 고르기) · Filled(뷰 전환) · Outlined(Figma Secondary — 폼·설정 값 고르기). 폼 밖에서 variant 를 안 적으면 Pill 이에요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow stack>
        {SEG_VARIANTS.map((v) => (
          <DemoCol key={v} label={v}>
            <SegmentControl variant={v} items={items} defaultValue="all" />
          </DemoCol>
        ))}
      </DemoRow>
    ),
    code: `${IMPORT}

${ITEMS}

${SEG_VARIANTS.map((v) => `<SegmentControl variant="${v}" items={items} defaultValue="all" />`).join('\n')}`,
  },
  {
    id: 'form',
    title: 'FormField 안',
    desc: 'FormField 로 감싸면 variant 를 안 적어도 Outlined 예요. 제목이 세그먼트 이름이 되고 helper · required 가 연결돼요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow>
        <FormField label="응답 방식" required helper="참여자가 고를 수 있는 방식이에요">
          <SegmentControl
            items={[
              { value: 'one', label: '하나만' },
              { value: 'multi', label: '여러 개' },
            ]}
            defaultValue="one"
          />
        </FormField>
      </DemoRow>
    ),
    code: `${IMPORT.replace('{ SegmentControl }', '{ FormField, SegmentControl }')}

<FormField label="응답 방식" required helper="참여자가 고를 수 있는 방식이에요">
  <SegmentControl
    items={[
      { value: 'one', label: '하나만' },
      { value: 'multi', label: '여러 개' },
    ]}
    defaultValue="one"
  />
</FormField>`,
  },
  {
    id: 'count',
    title: 'Count Badge',
    desc: 'Count badge 는 Pill 전용이에요. Filled/Outlined 에는 표시하지 않아요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow>
        <SegmentControl
          variant="pill"
          items={[
            { value: 'event', label: '이벤트', count: 3 },
            { value: 'end', label: '종료', count: 4 },
          ]}
          defaultValue="event"
        />
      </DemoRow>
    ),
    code: `${IMPORT}

<SegmentControl
  variant="pill"
  items={[
    { value: 'event', label: '이벤트', count: 3 },
    { value: 'end', label: '종료', count: 4 },
  ]}
  defaultValue="event"
/>`,
  },
  {
    id: 'icon',
    title: 'Icon',
    desc: '항목 왼쪽에 아이콘을 붙일 수 있어요(items[].icon, 기본은 없음). Filled · Outlined 에서만 보이고 크기는 lg 24 · md · sm 16 이에요. 체크를 넣을 때는 모든 항목에 같이 넣어요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow stack>
        <SegmentControl
          variant="filled"
          items={items.map((it) => ({ ...it, icon: check(16) }))}
          defaultValue="all"
          aria-label="보기"
        />
        <SegmentControl
          variant="outlined"
          items={items.map((it) => ({ ...it, icon: check(16) }))}
          defaultValue="all"
          aria-label="보기"
        />
      </DemoRow>
    ),
    code: `${IMPORT}

// 아이콘은 프로젝트에서 쓰는 아이콘을 넣어요. 아래는 새 아이콘 세트의 check 모양이에요
const Check = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M18.75 7.5L9.75 16.5L5.25 12" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

<SegmentControl
  variant="filled"
  items={[
    { value: 'all', label: '전체', icon: <Check /> },
    { value: 'new', label: '최신', icon: <Check /> },
    { value: 'hot', label: '인기', icon: <Check /> },
  ]}
  defaultValue="all"
  aria-label="보기"
/>`,
  },
  {
    id: 'layout',
    title: 'Layout · Size',
    desc: 'Fill 은 옵션 5개 이하일 때만. 같은 화면 내 사이즈는 통일해요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow stack>
        <DemoCol label="fill · md">
          <SegmentControl layout="fill" size="md" items={items} defaultValue="all" />
        </DemoCol>
        <DemoCol label="hug · sm">
          <SegmentControl layout="hug" size="sm" items={items} defaultValue="all" />
        </DemoCol>
      </DemoRow>
    ),
    code: `${IMPORT}

<SegmentControl layout="fill" size="md" items={items} defaultValue="all" />
<SegmentControl layout="hug" size="sm" items={items} defaultValue="all" />`,
  },
  {
    id: 'controlled',
    title: 'Controlled',
    desc: '항상 하나만 선택돼요. 복수 선택은 Checkbox 나 Filter Chip 이에요.',
    previewName: 'SegmentControl',
    preview: (
      <DemoRow>
        <ControlledDemo />
      </DemoRow>
    ),
    code: `${IMPORT}
import { useState } from 'react';

const [view, setView] = useState('all');

<SegmentControl items={items} value={view} onChange={setView} />`,
  },
];

export default function SegmentControlCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
