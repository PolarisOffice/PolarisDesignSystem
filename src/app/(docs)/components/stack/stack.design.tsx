import Link from 'next/link';
import ImplementationNotes from '@/components/docs/ImplementationNotes';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecVal } from '@/components/docs/SpecTable';
import { Button, Container, Inline, Stack } from '@polarisoffice/pds-react';
import { DemoSurface } from '@/components/docs/Demo';
import { FitDemo } from '@/components/docs/FitDemo';
import { CONTAINER_WIDTHS } from '../../foundation/layout.data';
import { STACK_CODE_RULES, STACK_GAPS, STACK_GUIDELINES, STACK_PARTS } from './stack.data';

const box = { padding: '10px 14px', borderRadius: 8, background: 'var(--color-fill-normal)', fontSize: 13 } as const;

/** Stack · Inline · Container — Design 탭(2026-10-26 신설, 코드 전용 레이아웃 부품) */
export default function StackDesign() {
  return (
    <>
      <H2>Components</H2>
      <p>
        간격과 폭을 이름으로만 받는 레이아웃 부품 셋이에요. 어떤 자리에 어떤 간격을 쓰는지는{' '}
        <Link href="/foundation/spacing">Spacing</Link>, 화면을 짜는 순서는 <Link href="/templates">Templates</Link> 에 있어요.
      </p>
      <ul>
        {STACK_PARTS.map((p) => (
          <li key={p.title}>
            <strong>{p.title}</strong>: {p.desc}
          </li>
        ))}
      </ul>

      <H3>Stack</H3>
      <DemoSurface>
        <div inert aria-hidden="true" style={{ width: 280 }}>
          <Stack gap="sm">
            <div style={box}>항목</div>
            <div style={box}>항목</div>
            <div style={box}>항목</div>
          </Stack>
        </div>
      </DemoSurface>

      <H3>Inline</H3>
      <DemoSurface>
        <div inert aria-hidden="true">
          <Inline gap="2xs">
            <Button variant="default" size={32}>취소</Button>
            <Button size={32}>저장</Button>
          </Inline>
        </div>
      </DemoSurface>

      <H3>Container</H3>
      <DemoSurface>
        <div inert aria-hidden="true" style={{ width: '100%' }}>
          <Container size="sm" style={{ outline: '1px dashed var(--color-line-normal)' }}>
            <div style={box}>좁은 폭 · 가운데 정렬</div>
          </Container>
        </div>
      </DemoSurface>
      <p>본문 옆에 신청 요약·결재선·도움말이 붙으면 옆 영역을 둬요. 좁은 화면에서는 옆 영역이 본문 아래로 내려가요.</p>
      <DemoSurface>
        {/* 문서 칸은 2열이 서는 폭보다 좁다 — 실제 폭(1064)으로 그리고 칸에 맞춰 줄여 보여 준다 */}
        <FitDemo width={1064} inert aria-hidden="true">
          <Container aside={<div style={{ ...box, height: 120 }}>옆 영역</div>} style={{ outline: '1px dashed var(--color-line-normal)' }}>
            <div style={{ ...box, height: 200 }}>본문</div>
          </Container>
        </FitDemo>
      </DemoSurface>

      <p>간격은 이름으로만 정해요. 어떤 자리에 어떤 간격을 쓰는지는 <Link href="/foundation/spacing">Spacing</Link> 의 자리별 간격에 있어요.</p>

      <H2>Guidelines</H2>
      <ul>
        {STACK_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

export function StackSpecification() {
  return (
    <>
      <H2>Specification</H2>
      <H3 id="container-1">Container</H3>
      <SpecTable
        caption="Container 폭 단계"
        columns={[
          { key: 'size', header: 'size', width: '18%' },
          { key: 'width', header: '최대 폭', width: '22%' },
          { key: 'use', header: '쓰는 화면', width: '60%' },
        ]}
        rows={CONTAINER_WIDTHS.map((c) => ({ size: <SpecVal>{c.size}</SpecVal>, width: <SpecVal>{c.width}</SpecVal>, use: c.use }))}
      />
      <p>좌우 여백은 화면 폭에 따라 16~24px 로 이어져요(clamp(16px, 4vw, 24px)).</p>
      <H3>Gap</H3>
      <SpecTable
        caption="자주 쓰는 gap 이름"
        columns={[
          { key: 'gap', header: 'gap', width: '18%' },
          { key: 'px', header: 'px', width: '18%' },
          { key: 'use', header: '쓰는 자리', width: '64%' },
        ]}
        rows={STACK_GAPS.map((g) => ({ gap: <SpecVal>{g.gap}</SpecVal>, px: <SpecVal>{g.px}</SpecVal>, use: g.use }))}
      />
      <ImplementationNotes items={[...STACK_CODE_RULES]} />
    </>
  );
}
