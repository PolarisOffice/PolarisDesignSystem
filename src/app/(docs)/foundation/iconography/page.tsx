import type { Metadata } from 'next';
import { H2 } from '@/components/docs/Heading';
import PageLead from '@/components/docs/PageLead';
import SpecTable from '@/components/docs/SpecTable';
import InfoNote from '@/components/docs/InfoNote';
import { pageMeta } from '@/lib/docs/pages';
import { KEYLINE_LEGEND, NAMING_RULES, SIZE_VARIATIONS } from './iconography.data';
import {
  BADGE_BOOK_OPEN_SVG,
  BADGE_FILE_LINK_SVG,
  BADGE_FILE_PLUS_SVG,
  GRID_SVG,
  STROKE_SVG,
} from './iconography.illustrations';
import s from './iconography.module.css';
import { withBase } from '@/lib/basePath';

const meta = pageMeta('/foundation/iconography')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/** Figma 에서 내보낸 고정 SVG(iconography.illustrations.ts)를 그대로 그린다 — 사용자 입력이 아니다 */
function Illus({ svg, label, className }: { svg: string; label: string; className?: string }) {
  return <div className={className ?? s.inlineSvg} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />;
}

const BADGE_ICONS = [
  { name: 'file-plus', svg: BADGE_FILE_PLUS_SVG },
  { name: 'file-link', svg: BADGE_FILE_LINK_SVG },
  { name: 'book-open-01', svg: BADGE_BOOK_OPEN_SVG },
];

/**
 * 원본: Figma 「Iconography B안」(Icon 페이지 3812:4102, 2026-11-19 개정 — 아이콘 리소스 교체와 함께).
 * Grid · Stroke · Badge 그림은 SVG 를 인라인해 토큰 색으로 그리고(양 테마), Keyline 그림은 바뀌지 않아
 * 기존 Figma 렌더 PNG(public/iconography/)를 그대로 쓴다. Figma 개정 시 같은 프레임에서 다시 내보낸다.
 */
export default function IconographyPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>아이콘은 명령, 기능, 디렉터리, 자주 쓰는 동작을 시각적으로 나타내는 기호예요.</PageLead>

      <H2>Style</H2>
      <p className={s.sectionDesc}>
        아이콘은 명료함, 일관성, 중립성을 지향해요. 선(Stroke) 중심의 아웃라인 스타일이며, 부드러운
        인상을 위해 선 끝과 모서리를 둥글게 처리해요.
      </p>

      <H2>Grid</H2>
      <p className={s.sectionDesc}>
        Grid는 24×24px을 기준으로 해요. 16px, 20px, 32px은 24px 아이콘을 2/3, 5/6, 4/3 비율로 축소,
        확대해 만들며, Stroke도 같은 비율(1px, 1.25px, 2px)이 돼요.
      </p>
      <div className={`${s.diagramWrap} ${s.diagramStack}`}>
        <Illus svg={GRID_SVG} label="24×24 기본 그리드와 키라인 네 가지" />
        <ul className={s.legend}>
          {KEYLINE_LEGEND.map((k) => (
            <li key={k.label}>
              <span
                className={s.swatch}
                style={{ borderColor: k.color, borderRadius: k.shape === 'circle' ? '50%' : 0 }}
                aria-hidden="true"
              />
              {k.label}
            </li>
          ))}
        </ul>
      </div>

      <H2>Stroke</H2>
      <p className={s.sectionDesc}>
        Stroke는 24px 기준 1.5px이에요. 16px은 1px, 20px은 1.25px, 32px은 2px로 아이콘 크기와 같은
        비율이에요.
        <br />
        선은 키라인 위에 중심을 맞춰 그려요(Stroke 정렬: Center). 그래서 두께의 절반은 키라인 안쪽, 절반은
        바깥쪽에 놓여요.
      </p>
      <div className={s.diagramWrap}>
        <Illus svg={STROKE_SVG} label="두께 1.5px 선의 중심이 키라인 위에 놓인 문서 아이콘" />
      </div>

      <H2>Keyline Shapes</H2>
      <p className={s.sectionDesc}>
        24px 기준 키라인이에요. 아이콘 형태에 맞는 키라인 안에 그리고, 어떤 경우에도 Live area(20×20)를
        넘지 않아요. 키라인은 넘지 않는 기준이며 모든 아이콘이 꽉 채울 필요는 없어요.
        <br />
        Circle Ø20, Square 18×18, Horizontal Rectangle 20×16, Vertical Rectangle 16×20
      </p>
      <div className={s.diagramWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${s.figmaIllus} ${s.illusLight}`}
          src={withBase('/iconography/keyline-shapes.png')}
          alt="Circle · Square · Horizontal Rectangle · Vertical Rectangle 키라인"
          width={702}
          height={230}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={`${s.figmaIllus} ${s.illusDark}`}
          src={withBase('/iconography/keyline-shapes-dark.png')}
          alt=""
          aria-hidden="true"
          width={702}
          height={230}
        />
      </div>
      <InfoNote>
        <strong className={s.noteTitle}>측정 기준: 도형 경계(선의 중심)</strong>
        키라인, Live area, 아이콘 크기는 모두 Stroke 두께를 뺀 도형 경계, 즉 선의 중심을 기준으로 재요.
        실제 화면에 보이는 바깥 크기는 양쪽으로 Stroke 두께의 절반씩, 합쳐서 Stroke 두께만큼 커져요. 예:
        Circle Ø20 아이콘은 Stroke 1.5를 포함하면 바깥 크기가 21.5예요.
      </InfoNote>

      <H2>Badge Icons</H2>
      <p className={s.sectionDesc}>
        문서에 더하기가 붙거나 책에 체크가 붙는 것처럼 본체에 작은 배지가 겹치는 아이콘의 규칙이에요.
        본체 선을 배지 주변에서 끊어 간격을 두고 모든 선을 Stroke로 유지해요.
      </p>
      <div className={s.diagramWrap}>
        <ul className={s.badgeRow}>
          {BADGE_ICONS.map((b) => (
            <li key={b.name}>
              <Illus svg={b.svg} label={`${b.name} 아이콘`} className={s.badgeFigure} />
              <span className={s.badgeName}>{b.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <InfoNote>
        <strong className={s.noteTitle}>간격 기준: 24px에서 1.5px</strong>
        간격은 끊긴 본체 선의 끝에서 배지 선까지, 눈에 보이는 바깥 가장자리 사이의 거리예요. 24px 기준
        1.5px로 두고 16px, 20px, 32px은 24px을 그대로 축소, 확대해요. 끊긴 선의 끝은 다른 선과 같이
        둥글게(Round cap) 처리해요.
        <br />
        마스크, 빼기 연산, 배경색 선으로 본체를 가리는 방식은 쓰지 않아요. 배경색이 바뀌면 깨지고 코드에서
        선 두께와 색을 바꿀 수 없기 때문이에요.
      </InfoNote>

      <H2>Size Variation</H2>
      <p className={s.sectionDesc}>
        아이콘은 16, 20, 24, 32 네 사이즈를 써요. 16, 20, 32는 24 아이콘을 2/3, 5/6, 4/3 비율로 그대로
        축소, 확대한 것으로 Stroke까지 같은 비율이에요. 아래 값은 도형 경계(선의 중심) 기준이에요.
      </p>
      <SpecTable
        columns={[
          { key: 'size', header: 'Size', width: '15%' },
          { key: 'stroke', header: 'Stroke', width: '15%' },
          { key: 'padding', header: 'Padding', width: '20%' },
          { key: 'liveArea', header: 'Live area', width: '20%' },
          {
            key: 'outerPadding',
            label: '외부 Padding',
            header: (
              <>
                외부 Padding <span className={s.thSub}>터치 영역 48×48</span>
              </>
            ),
            width: '30%',
          },
        ]}
        rows={SIZE_VARIATIONS.map((r) => ({
          size: <span className={s.svVal}>{r.size}</span>,
          stroke: r.stroke,
          padding: <span className={s.svMono}>{r.padding}</span>,
          liveArea: r.liveArea,
          outerPadding: <span className={s.svMono}>{r.outerPadding}</span>,
        }))}
      />

      <H2>Naming</H2>
      <p className={s.sectionDesc}>
        아이콘 이름은 소문자 영문, 숫자, 하이픈(-)만 써요. 단어는 하이픈으로 잇고, 채움형은 이름 끝에
        -fill을 붙여요.
      </p>
      <SpecTable
        columns={[
          { key: 'good', header: '올바른 예', width: '30%' },
          { key: 'bad', header: '잘못된 예', width: '30%' },
          { key: 'rule', header: '규칙', width: '40%' },
        ]}
        rows={NAMING_RULES.map((r) => ({
          good: <code className={s.nameCode}>{r.good}</code>,
          bad: <span className={s.nameBad}>{r.bad}</span>,
          rule: r.rule,
        }))}
      />
    </>
  );
}
