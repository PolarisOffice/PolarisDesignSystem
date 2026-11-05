import { Button, ListRow, Select, StatusBadge, Toggle, UserIcon } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { Button, ListRow, Select, StatusBadge, Toggle, UserIcon } from '${PDS_PACKAGE}';`;
const LANGS = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
];
const card = { width: '100%', maxWidth: 480, border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' } as const;

export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'settings',
    title: '설정 목록',
    desc: '여러 행은 카드 안에 붙여 쌓고 구분선을 두지 않아요. 오른쪽 자리에는 하나만 둬요. 바꾸면 바로 적용되는 설정이라 저장 버튼이 없어요.',
    previewName: 'ListRow',
    code: `${IMPORT}

<div style={{ border: '1px solid var(--color-line-neutral)', borderRadius: 12, overflow: 'hidden' }}>
  <ListRow leading={<UserIcon size={24} />} title="계정" description="이름과 이메일을 바꿔요" chevron onClick={openAccount} />
  <ListRow title="언어" description="메뉴와 안내 문구에 쓰는 언어" trailing={<Select size="sm" width={160} options={LANGS} value={lang} onChange={setLang} aria-label="언어" />} />
  <ListRow title="알림 받기" trailing={<Toggle checked={on} onChange={setOn} aria-label="알림 받기" />} />
  <ListRow title="비밀번호" description="마지막 변경 3개월 전" trailing={<Button variant="default" size={32}>변경</Button>} />
</div>`,
    preview: (
      <DemoRow>
        <div style={card}>
          <ListRow leading={<UserIcon size={24} />} title="계정" description="이름과 이메일을 바꿔요" chevron />
          <ListRow title="언어" description="메뉴와 안내 문구에 쓰는 언어" trailing={<Select size="sm" width={160} options={LANGS} value="ko" aria-label="언어" />} />
          <ListRow title="알림 받기" trailing={<Toggle checked aria-label="알림 받기" />} />
          <ListRow title="비밀번호" description="마지막 변경 3개월 전" trailing={<Button variant="default" size={32}>변경</Button>} />
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'status',
    title: '상태가 있는 목록',
    desc: '상태는 오른쪽에 Status Badge 로 보여 줘요.',
    previewName: 'ListRow',
    code: `${IMPORT}

<ListRow title="2026년 3분기 보고서" description="김오웬 · 10월 24일" trailing={<StatusBadge tone="success">완료</StatusBadge>} chevron onClick={open} />`,
    preview: (
      <DemoRow>
        <div style={card}>
          <ListRow title="2026년 3분기 보고서" description="김오웬 · 10월 24일" trailing={<StatusBadge tone="success">완료</StatusBadge>} chevron />
          <ListRow title="신규 입사자 안내" description="서미라 · 10월 26일" trailing={<StatusBadge tone="warning">확인 필요</StatusBadge>} chevron />
        </div>
      </DemoRow>
    ),
  },
];

export default function ListRowCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
