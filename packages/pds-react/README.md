# @polarisoffice/pds-react

Polaris Design System 의 React 컴포넌트입니다. 치수·색은 Figma
`📚Polaris Design System` 실측값이며, 렌더 결과를 디자인과 대조하는 검증기가 함께 있습니다.

```bash
npm install @polarisoffice/pds-react
```

> **AI 로 화면을 만든다면** — 화면 하나를 통째로 만드는 요청("계약서 관리 화면 만들어 줘")에는 아래
> [화면 템플릿](#화면-템플릿)에서 맞는 것을 먼저 고르세요. 맞는 템플릿이 있으면 그것을 import 하고 제목 · 문구 · 데이터만
> 채웁니다. 부품을 하나씩 조합해 같은 화면을 다시 짜지 않습니다. 각 템플릿이 받는 값은 `dist/index.d.ts` 의
> `…TemplateProps` 에 설명과 함께 있습니다.

## 쓰기

```tsx
import { Button, InputField } from '@polarisoffice/pds-react';
import '@polarisoffice/pds-react/tokens.css';   // 토큰 + 웹폰트

export default function Example() {
  return (
    <>
      <Button variant="primary" size={48}>버튼</Button>
      <InputField label="이메일" placeholder="name@example.com" />
    </>
  );
}
```

`tokens.css` 는 한 번만 불러오면 됩니다. CSS 변수(`--color-*`, `--radius-*`,
`--typography-*`)를 정의합니다. 서체 **Pretendard 는 포함되지 않습니다** — 외부 CDN 을 자동으로
부르지 않으므로 프로젝트가 직접 로드하세요(없으면 시스템 한글 서체로 폴백됩니다):

```bash
npm i pretendard
```

```ts
// app/layout.tsx — tokens.css 와 같은 자리
import 'pretendard/dist/web/static/pretendard-dynamic-subset.css';
```

React 18 이상이 필요합니다. 상태를 가진 컴포넌트에는 `'use client'` 가 붙어 있어
Next.js App Router 의 서버 컴포넌트에서 그대로 가져다 쓸 수 있습니다.

## Next.js 링크 (앱에 한 번)

목록 줄 · 카드 · 메뉴 · 버튼의 `href` 는 기본이 일반 `<a>` 라, 누르면 페이지 전체를 다시 불러와 메뉴까지 깜빡입니다.
Next.js 앱은 `PdsProvider` 로 한 번 감싸 두면 모든 PDS 링크가 Next 링크가 되어 바뀐 부분만 갈아 끼웁니다.

```tsx
// app/providers.tsx — Link 는 함수라 서버 컴포넌트(layout)에서 바로 넘길 수 없어 이 파일을 둡니다
'use client';
import Link from 'next/link';
import { PdsProvider } from '@polarisoffice/pds-react';

export function Providers({ children }: { children: React.ReactNode }) {
  return <PdsProvider link={Link}>{children}</PdsProvider>;
}
```

```tsx
// app/layout.tsx
<body><Providers>{children}</Providers></body>
```

링크마다 따로 `Link` 로 감싸거나 `onClick` 으로 `router.push` 하지 않습니다(빠뜨린 링크만 깜빡이고, 새 탭 열기가 안 됩니다).

## 컴포넌트

| | 변형 축 |
|---|---|
| `Button` | `variant` 10종 (primary·default·ai·sub·gray·black·delete + ghost 3종) × `size` 6종 (24·32·40·48·54·64, **숫자**) |
| `InputField` | 상태는 값·상호작용으로 결정 · `leftIcon` · `revealToggle` · `error` |
| `Toggle` | `size` (`md` · `sm`) · `label` |
| `Checkbox` · `Radio` · `RadioGroup` | `tone` (`brand` · `ai`) · `indeterminate` |
| `Tabs` | `variant` (`primary` · `secondary`) · `layout` (`fill` · `hug`) · `size` (`medium` · `small`) |
| `SegmentControl` | `variant` (`pill` · `filled` · `outlined`) · `layout` · `size` (`md` · `sm`) |
| `Select` | `size` (`lg` · `md` · `sm`) |
| `Menu` · `MenuItem` · `MenuDivider` | `selected` · `hasSubmenu` · `hideCheck` |
| `Table` · `Badge` · `Credit` | |
| `Tooltip` | `placement` (`top` · `bottom` · `left` · `right` · `none`) |
| `Toast` · `Toaster` · `toast()` | `type` (`default` · `success` · `error`) · `placement` (`top` · `bottom`) |
| `Popup` | 버튼 1~2개 · `closable` · `dontShowAgain` |
| `Dim` | `loading` |
| `IconButton` · `DownloadIcon` · `UserIcon` | |

각 컴포넌트는 지원 축을 코드로 알립니다.

```ts
Button.supportedProps    // { variant: [...10], size: [24, 32, 40, 48, 54, 64] }
Tooltip.supportedProps   // { placement: ['top','bottom','left','right','none'] }
```

## 화면 템플릿

컴포넌트를 조합해 둔 화면 본문입니다. 컴포넌트처럼 import 하고, 바꿀 것(제목 · 버튼 · 탭 · 표 칼럼 · 데이터)만 props 로 넘깁니다.
구역 순서 · 간격 · 화면 폭 · 좁은 화면 배치는 템플릿이 정합니다.

| 템플릿 | 화면 |
|---|---|
| `ListTemplate` | 목록 · 표 — 같은 종류가 여러 건 쌓이는 화면(구성원 · 계약서 · 신청 내역) |
| `DetailTemplate` | 상세 — 한 건을 자세히 보고 처리하는 화면, 옆 칸에 결재선 · 이력 |
| `FormTemplate` | 입력 폼 — 정보를 적어 보내는 화면(신청 · 등록 · 수정) |
| `SettingsTemplate` | 설정 — 바꾸면 바로 적용되는 항목 묶음, 저장 버튼 없음 |
| `LibraryTemplate` | 문서 보관함 — 미리보기 카드 격자 |
| `DashboardTemplate` | 대시보드 — 숫자 카드 · 처리할 일 · 최근 항목 |
| `ResultTemplate` | 완료 · 오류 — 신청 완료 · 권한 없음 · 없는 페이지 · 점검 중 |
| `LandingTemplate` | 랜딩 — 서비스 소개 첫 페이지 |
| `BoardTemplate` · `BoardPostTemplate` | 게시판 — 글 목록 · 글 읽기 |

템플릿에는 **화면 틀(상단 메뉴 · 왼쪽 메뉴)이 없습니다.** 틀은 앱에 `AppShell` 로 한 번 만들고, 템플릿은 그 안에 넣습니다.

```tsx
import { AppShell, Gnb, Lnb, ListTemplate, Button } from '@polarisoffice/pds-react';

<AppShell gnb={<Gnb brand="업무 지원" />} lnb={<Lnb sections={SECTIONS} />}>
  <ListTemplate
    title="계약서 관리"
    actions={<Button>새 계약</Button>}
    columns={COLUMNS}
    rows={rows}
    rowKey={(r) => r.id}
  />
</AppShell>
```

검색 · 탭 · 필터로 목록을 거르는 일은 앱이 합니다. 템플릿은 넘겨받은 `rows` · `items` 를 그립니다.
화면마다 쓰임새 · 구조 · 미리보기는 문서 사이트의 Templates 에 있습니다.

## 스타일 방식

CSS 변수 + 인라인 style 만 씁니다. 런타임 스타일 엔진(emotion 등)이 없어 어떤
번들러에서도 그대로 돌아가고, 토큰 값을 바꾸면 **재빌드 없이** 반영됩니다.

```js
document.documentElement.style.setProperty('--color-accent-normal', '#00c853');
// 버튼·탭·체크박스가 함께 따라옵니다
```

## 다크 모드

`tokens.css` 가 `html[data-theme="dark"]` 로 다크 팔레트를 정의합니다.

```js
document.documentElement.setAttribute('data-theme', 'dark');
```

색 토큰은 두 갈래입니다 — 테마에 따라 **뒤집히는 것**(`--color-label-inverse`,
`--color-background-base`, `--color-action-normal`)과 **고정인 것**(`--color-static-white`,
`--color-accent-normal`, `--color-layer-overlay`). 직접 색을 조합할 때는 전경과 배경을
같은 갈래에서 골라야 합니다. 섞으면 라이트에서는 멀쩡하다가 다크에서만 글자가 묻힙니다.

## 값의 출처

치수·색은 **디자인이 정본**입니다. 문서 산문과 어긋나면 디자인을 따랐고, 그런
자리는 코드 주석에 남겼습니다(Toast 배경·너비, Tooltip radius·padding,
Toggle 크기, Radio 점 지름 등).

## 라이선스

Apache-2.0
