import type { Metadata } from 'next';
import PageLead from '@/components/docs/PageLead';
import { H2 } from '@/components/docs/Heading';
import { CHANGELOG, type ChangelogEntry } from '@/lib/docs/changelog';
import s from './changelog.module.css';
import { pageMeta } from '@/lib/docs/pages';

const meta = pageMeta('/changelog')!;
export const metadata: Metadata = { title: meta.title, description: meta.description };

/**
 * 절 제목은 버전만 — 앵커(`_1-1-0`)가 발행일을 채워도 안 바뀌게. 날짜는 제목 아래 한 줄.
 * 묶음 이름은 헤딩이 아니라 눈썹 라벨 — 버전마다 반복되는 텍스트가 목차·앵커 규약
 * (같은 텍스트 헤딩은 명시 id)과 부딪히고 목차만 길어진다.
 * 새로 생긴 것은 N, 바뀐 것은 U 배지(옅은 면 — 2026-10-30 피그마 시안에서 고름), 나머지는 글머리표.
 */
type SectionKey = 'breaking' | 'added' | 'changed' | 'fixed';
const SECTIONS: { key: SectionKey; label: string; tag?: 'N' | 'U' }[] = [
  { key: 'breaking', label: '꼭 확인할 변경' },
  { key: 'added', label: '새로 생긴 것', tag: 'N' },
  { key: 'changed', label: '바뀐 것', tag: 'U' },
  { key: 'fixed', label: '고친 것' },
];

/** x.y.0(첫 발행·minor)만 내용을 펼친다 — patch 는 버전·날짜만 남기고 내용은 접는다(2026-09-18) */
const isMajorOrMinor = (v: string) => v.split('.')[2] === '0';

/** 연속된 patch 항목을 한 덩어리로 묶는다 — 내림차순 그대로 */
type Group = { kind: 'full'; entry: ChangelogEntry } | { kind: 'patches'; entries: ChangelogEntry[] };
const groups: Group[] = [];
for (const entry of CHANGELOG) {
  if (isMajorOrMinor(entry.version)) groups.push({ kind: 'full', entry });
  else {
    const last = groups[groups.length - 1];
    if (last?.kind === 'patches') last.entries.push(entry);
    else groups.push({ kind: 'patches', entries: [entry] });
  }
}

/** 항목 문장 — changelog.ts 가 쓰는 `**굵게**` 와 `` `코드` `` 두 가지만 그린다 */
function Item({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong>
    : part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code>
    : part,
  );
}

function Details({ entry }: { entry: ChangelogEntry }) {
  return SECTIONS.map(({ key, label, tag }) => {
    const items = entry[key];
    if (!items?.length) return null;
    return (
      <div key={key}>
        <p className={key === 'breaking' ? `${s.eyebrow} ${s.eyebrowStrong}` : s.eyebrow}>{label}</p>
        <ul className={tag ? s.tagged : undefined}>
          {items.map((item) => (
            <li key={item}>
              {/* 묶음 이름(눈썹)이 뜻을 이미 말하므로 낭독기엔 배지를 읽히지 않는다 */}
              {tag && <span className={tag === 'N' ? `${s.tag} ${s.tagNew}` : `${s.tag} ${s.tagUpdated}`} aria-hidden>{tag}</span>}
              <span><Item text={item} /></span>
            </li>
          ))}
        </ul>
      </div>
    );
  });
}

/**
 * 변경 이력 — changelog.ts 를 버전 내림차순으로 그린다(2026-09-18 신설, 2026-10-30 형식 개편).
 * 날짜가 없는 항목은 아직 발행 전(release:pds 가 채운다)이라 그렇게 표시한다.
 * 첫 발행·minor(x.y.0)만 절로 펼치고, 사이의 patch 들은 한 덩어리로 접어 버전·날짜만 보인다 —
 * 값 하나 고친 릴리스까지 다 펼치면 새 컴포넌트가 묻힌다(사용자 결정). 접힌 안엔 내용이 그대로 있다.
 */
export default function ChangelogPage() {
  return (
    <>
      <h1>{meta.title}</h1>
      <PageLead>
        <code>@polarisoffice/pds-react</code> 버전별 변경 사항이에요. 호환이 깨지는 변경은 버전마다 맨 위에 모아 뒀어요.
      </PageLead>

      {groups.map((g) =>
        g.kind === 'full' ? (
          <section key={g.entry.version}>
            <H2>{g.entry.version}</H2>
            {/* 제목에 딸린 메타 — 문단이 아니라 12px 흐린 글자로 제목 바로 아래 */}
            <p className={s.meta}>{g.entry.date ? `${g.entry.date} 발행` : '발행 준비 중'}</p>
            {g.entry.summary && <p className={s.summary}>{g.entry.summary}</p>}
            <Details entry={g.entry} />
          </section>
        ) : (
          <details key={g.entries[0].version} className={s.patches}>
            <summary className={s.patchesSummary}>
              {g.entries.length > 1 ? `${g.entries[g.entries.length - 1].version} – ` : ''}
              {g.entries[0].version} · 패치 {g.entries.length}건
            </summary>
            {g.entries.map((entry) => (
              <div key={entry.version} className={s.patch}>
                <p className={s.patchHead}>
                  <strong>{entry.version}</strong> <span className={s.meta}>{entry.date ?? '발행 준비 중'}</span>
                </p>
                <Details entry={entry} />
              </div>
            ))}
          </details>
        ),
      )}
    </>
  );
}
