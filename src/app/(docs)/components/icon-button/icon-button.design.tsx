import type { CSSProperties, ReactNode } from 'react';
import { H2, H3 } from '@/components/docs/Heading';
import SpecTable, { SpecToken, SpecVal } from '@/components/docs/SpecTable';
import Anatomy from '@/components/docs/Anatomy';
import AnatomyFigure from '@/components/docs/AnatomyFigure';
import { CaseList, CaseBlock } from '@/components/docs/CaseList';
import { TabSwitchLink } from '@/components/docs/DocTabs';
import Swatch from '@/components/docs/Swatch';
import {
  CloseIcon,
  DownloadIcon,
  FilterIcon,
  IconButton,
  MoreIcon,
  SearchIcon,
  UserIcon,
} from '@polarisoffice/pds-react';
import {
  ICON_BUTTON_ANATOMY,
  ICON_BUTTON_CASES,
  ICON_BUTTON_GUIDELINES,
  ICON_BUTTON_SIZES,
  ICON_BUTTON_STATES,
  ICON_BUTTON_TOKENS,
  ICON_BUTTON_VARIANTS,
  type IconButtonCaseSample,
} from './icon-button.data';
import s from './icon-button.module.css';

/**
 * IconButton — Design 탭. 원본: Figma `Action → IconButton`(4527:8230).
 * 프리뷰는 그림이라 inert 로 클릭·포커스를 막는다(Toggle 과 같은 결정) — 살아있는 데모는 Code 탭에 있다.
 */

const ICONS: Record<IconButtonCaseSample['icons'][number], (size: number) => ReactNode> = {
  search: (n) => <SearchIcon size={n} />,
  user: (n) => <UserIcon size={n} />,
  more: (n) => <MoreIcon size={n} />,
  download: (n) => <DownloadIcon size={n} />,
  filter: (n) => <FilterIcon size={n} />,
  close: (n) => <CloseIcon size={n} />,
};
const glyph = (box: 40 | 32 | 28) => (box === 40 ? 20 : 16);

/** State 표의 실물 — 마우스를 올리거나 누른 모습은 그 상태의 면을 style 로 덮어 그린다 */
const STATE_FACE: Record<(typeof ICON_BUTTON_STATES)[number]['state'], { ghost?: CSSProperties; filled?: CSSProperties; disabled?: boolean }> = {
  Default: {},
  Hover: { ghost: { background: 'var(--color-interaction-hover)' }, filled: { background: 'var(--color-fill-strong)' } },
  Pressed: { ghost: { background: 'var(--color-interaction-pressed)' }, filled: { background: 'var(--color-interaction-pressed)' } },
  Disabled: { disabled: true },
};

export default function IconButtonDesign() {
  return (
    <>
      <H2>Anatomy</H2>
      <AnatomyFigure
        scale={2}
        parts={[
          { n: '01', selector: 'button', anchor: 'left' },
          { n: '02', selector: 'button > svg' },
        ]}
      >
        {/* 도해 면(fill-neutral)과 Filled 면(fill-normal)이 거의 같은 색이라 흰 바탕을 한 겹 깐다 */}
        <span className={s.anatomyBase}>
          <IconButton variant="filled" icon={<MoreIcon />} aria-label="더보기" />
        </span>
      </AnatomyFigure>
      <Anatomy items={[...ICON_BUTTON_ANATOMY]} />

      <H2>Properties</H2>

      <H3>Variant</H3>
      <p>
        Ghost 와 Filled 두 가지예요. <TabSwitchLink to="code">코드로 보기</TabSwitchLink>
      </p>
      <SpecTable
        caption="IconButton 변형"
        columns={[
          { key: 'name', header: 'Variant', width: '18%' },
          { key: 'preview', header: 'Preview', width: '22%' },
          { key: 'usage', header: '쓰는 자리', width: '60%' },
        ]}
        rows={ICON_BUTTON_VARIANTS.map((v) => ({
          name: <strong>{v.label}</strong>,
          preview: (
            <span className={s.preview} inert aria-hidden="true">
              <IconButton variant={v.name} size={32} icon={<MoreIcon />} />
            </span>
          ),
          usage: v.usage,
        }))}
      />

      <H3>Size</H3>
      <p>
        40 · 32 · 28 세 단계예요. 아이콘은 40 에 20, 32 · 28 에 16 이고, 모서리는 같은 높이의 Button 과 같아요.
      </p>
      <SpecTable
        caption="크기별 아이콘 · 모서리 · 쓰는 자리"
        columns={[
          { key: 'size', header: 'Size', width: '14%' },
          { key: 'preview', header: 'Preview', width: '18%' },
          { key: 'icon', header: 'Icon', width: '12%' },
          { key: 'radius', header: 'Radius', width: '12%' },
          { key: 'usage', header: '쓰는 자리', width: '44%' },
        ]}
        rows={ICON_BUTTON_SIZES.map((r) => ({
          size: <strong>{r.size}</strong>,
          preview: (
            <span className={s.preview} inert aria-hidden="true">
              <IconButton variant="filled" size={r.size} icon={<MoreIcon />} />
            </span>
          ),
          icon: <SpecVal>{`${r.icon}px`}</SpecVal>,
          radius: <SpecVal>{`${r.radius}px`}</SpecVal>,
          usage: r.usage,
        }))}
      />

      <H3>State</H3>
      <p>Default · Hover · Pressed · Disabled 네 상태예요.</p>
      <SpecTable
        caption="상태별 실물"
        columns={[
          { key: 'state', header: 'State', width: '18%' },
          { key: 'ghost', header: 'Ghost', width: '16%' },
          { key: 'filled', header: 'Filled', width: '16%' },
          { key: 'desc', header: '설명', width: '50%' },
        ]}
        rows={ICON_BUTTON_STATES.map((r) => {
          const f = STATE_FACE[r.state];
          return {
            state: <strong>{r.state}</strong>,
            ghost: (
              <span className={s.preview} inert aria-hidden="true">
                <IconButton size={32} icon={<MoreIcon />} disabled={f.disabled} style={f.ghost} />
              </span>
            ),
            filled: (
              <span className={s.preview} inert aria-hidden="true">
                <IconButton variant="filled" size={32} icon={<MoreIcon />} disabled={f.disabled} style={f.filled} />
              </span>
            ),
            desc: r.desc,
          };
        })}
      />

      <H2>Case</H2>
      <CaseList>
        {ICON_BUTTON_CASES.map((c) => (
          <CaseBlock key={c.n} badge={c.n} title={c.title} sub={c.desc}>
            <div className={s.casePreview} inert aria-hidden="true">
              {c.sample.icons.map((k) => (
                <IconButton key={k} size={c.sample.size} variant={c.sample.variant} icon={ICONS[k](glyph(c.sample.size))} />
              ))}
            </div>
          </CaseBlock>
        ))}
      </CaseList>

      <H2>Guidelines</H2>
      <ul>
        {ICON_BUTTON_GUIDELINES.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </>
  );
}

/** Specification — Code 탭 끝(다른 페이지와 같이 Design 탭은 쓰임새, Code 탭은 구현 값) */
export function IconButtonSpecification() {
  return (
    <>
      <H2>Specification</H2>

      <H3>Size</H3>
      <SpecTable
        caption="IconButton 크기별 치수"
        columns={[
          { key: 'size', header: 'Size', width: '25%' },
          { key: 'box', header: 'Box', width: '25%' },
          { key: 'icon', header: 'Icon', width: '25%' },
          { key: 'radius', header: 'Radius', width: '25%' },
        ]}
        rows={ICON_BUTTON_SIZES.map((r) => ({
          size: <strong>{r.size}</strong>,
          box: <SpecVal>{`${r.size}×${r.size}px`}</SpecVal>,
          icon: <SpecVal>{`${r.icon}×${r.icon}px`}</SpecVal>,
          radius: <SpecVal>{`${r.radiusToken} (${r.radius}px)`}</SpecVal>,
        }))}
      />

      <H3>Token</H3>
      <SpecTable
        caption="IconButton 이 쓰는 디자인 토큰"
        columns={[
          { key: 'prop', header: '속성', width: '30%' },
          { key: 'token', header: 'Token', width: '38%' },
          { key: 'value', header: 'Value', width: '32%' },
        ]}
        rows={ICON_BUTTON_TOKENS.map((t) => ({
          prop: t.prop,
          token: t.token === '—' ? '—' : <SpecToken>{t.token}</SpecToken>,
          value: t.value.startsWith('#') ? <Swatch hex={t.value} /> : <SpecVal>{t.value}</SpecVal>,
        }))}
      />
    </>
  );
}
