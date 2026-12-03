'use client';

import { useState } from 'react';
import { Button } from '@polarisoffice/pds-react';
import { withBase } from '@/lib/basePath';
import { trackFeature } from '@/lib/docs/track';

/**
 * 템플릿 페이지 [URL 복사] — AI 용 글 버전(/llm/templates/{slug}.md) 주소를 복사한다(2026-11-02).
 * AI 채팅에 붙여 넣고 "이 템플릿으로 ○○ 화면 만들어 줘" 라고 하면, 글 버전 맨 위 규칙대로 코드를 그대로 가져와 데이터만 바꾼다.
 * 클립보드가 막히면(권한 · 비보안 주소) 주소를 칸에 보여 주고 골라 둔다 — kit CopyCode 와 같은 이유로 조용히 실패하지 않게.
 */
export default function TemplateUrlCopy({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | { failed: string }>('idle');
  const copy = async () => {
    const url = new URL(withBase(`/llm/templates/${slug}.md`), location.origin).href;
    trackFeature('copy', 'template_url', slug);
    try {
      await navigator.clipboard.writeText(url);
      setState('copied');
      setTimeout(() => setState('idle'), 2000);
    } catch {
      setState({ failed: url });
    }
  };
  const failed = typeof state === 'object' ? state.failed : null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', flexWrap: 'wrap', margin: compact ? 0 : 'var(--spacing-md) 0' }}>
      <Button variant="default" size={compact ? 24 : 32} onClick={copy}>
        {state === 'copied' ? '복사했어요' : compact ? 'URL 복사' : 'AI에게 줄 URL 복사'}
      </Button>
      {failed ? (
        <input
          readOnly
          value={failed}
          aria-label="템플릿 URL — 직접 복사해 주세요"
          ref={(el) => el?.select()}
          onFocus={(e) => e.currentTarget.select()}
          style={{ flex: '1 1 280px', minWidth: 0, height: 32, padding: '0 10px', border: '1px solid var(--color-line-neutral)', borderRadius: 8, background: 'transparent', color: 'var(--color-label-normal)', fontSize: 13 }}
        />
      ) : compact ? null : (
        <span style={{ fontSize: 13, color: 'var(--color-label-alternative)' }}>
          AI 채팅에 붙여 넣고 &ldquo;이 템플릿으로 ○○ 화면 만들어 줘&rdquo;라고 하면 같은 화면이 나와요.
        </span>
      )}
    </div>
  );
}
