'use client';

import { useState } from 'react';
import TemplateUrlCopy from './TemplateUrlCopy';
import { trackFeature } from '@/lib/docs/track';
import s from './TemplateHowTo.module.css';

/**
 * 템플릿 페이지 Code 탭 맨 위 "쓰는 법" (2026-11-02 시안 — 컴포넌트 페이지처럼 탭 안으로) — 사용자가 처음 묻는 "이걸 어떻게 쓰지?" 에 바로 답한다.
 * 패키지를 설치한 사용자는 컴포넌트처럼 import 한다. 원본 코드 URL 은 그 밖(PDS 없는 AI)을 위한 보조 길.
 * 이 문서는 외부 사용자도 보므로 사내 서비스(PAX) 안내는 넣지 않는다(2026-11-04).
 * import 이름은 `{Slug}Template` — 패키지 src/templates 의 export 와 같다(board 는 글 읽기용 BoardPostTemplate 도 있다).
 */
const pascal = (slug: string) => slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());

function CopyLine({ text, code = false }: { text: string; code?: boolean }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    trackFeature('copy', code ? 'code' : 'prompt');
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      /* 클립보드가 막히면 글자를 직접 골라 복사한다 — 칸은 user-select 가능 */
    }
  };
  return (
    <div className={s.line}>
      {code ? <code className={s.text}>{text}</code> : <span className={s.text}>{text}</span>}
      <button type="button" className={s.copy} onClick={copy}>
        {done ? '복사했어요' : '복사'}
      </button>
    </div>
  );
}

export default function TemplateHowTo({ slug, name }: { slug: string; name: string }) {
  const comp = `${pascal(slug)}Template`;
  const short = name.split(' · ')[0]; // "목록 · 표" → "목록" — 말로 부르기 좋게
  return (
    <div className={s.wrap}>
      <div className={s.card}>
        <div className={s.head}>내 프로젝트에 PDS를 설치했다면</div>
        <p className={s.desc}>컴포넌트처럼 가져와 써요. AI에게 &ldquo;PDS {short} 템플릿으로&rdquo;라고 해도 돼요.</p>
        <CopyLine code text={`import { ${comp} } from '@polarisoffice/pds-react';`} />
      </div>
      <div className={s.more}>
        <span>PDS가 없는 AI에게 원본 코드를 통째로 주려면</span>
        <TemplateUrlCopy slug={slug} compact />
      </div>
    </div>
  );
}
