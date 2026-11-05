import { Button, DownloadIcon, PageHeader } from '@polarisoffice/pds-react';
import { CodeExample, CodeTabShell, type CodeExampleSpec } from '@/components/docs/CodeExample';
import { DemoRow } from '@/components/docs/Demo';
import { PDS_PACKAGE } from '@/lib/docs/package';

const IMPORT = `import { Button, DownloadIcon, PageHeader } from '${PDS_PACKAGE}';`;

// 미리보기는 as="h3" — 문서 페이지에 h1 이 둘이 되지 않게(코드 예시는 기본값 그대로)
export const EXAMPLES: CodeExampleSpec[] = [
  {
    id: 'page-header',
    title: 'Page Header',
    desc: '화면 맨 위 제목 영역이에요. 주 버튼 하나는 actions 에, 보조 동작은 moreActions 에 줘요. 767 이하에서는 보조 동작이 더보기(⋯)로 접혀요.',
    previewName: 'PageHeader',
    code: `${IMPORT}

<PageHeader
  title="사용자 관리"
  description="회사 구성원의 권한과 사용량을 관리해요."
  moreActions={[{ label: '내보내기', icon: <DownloadIcon size={18} />, onClick: exportCsv }]}
  actions={<Button>구성원 추가</Button>}
/>`,
    preview: (
      <DemoRow>
        <div style={{ width: '100%' }}>
          <PageHeader
            as="h3"
            title="사용자 관리"
            description="회사 구성원의 권한과 사용량을 관리해요."
            moreActions={[{ label: '내보내기', icon: <DownloadIcon size={18} /> }]}
            actions={<Button>구성원 추가</Button>}
          />
        </div>
      </DemoRow>
    ),
  },
  {
    id: 'section',
    title: 'Section',
    desc: '화면 안 구역 제목은 level="section" 이에요. 제목이 20 으로 작아지고 버튼은 32 를 써요.',
    previewName: 'PageHeader',
    code: `${IMPORT}

<PageHeader level="section" title="최근 활동" actions={<Button variant="default">전체 보기</Button>} />`,
    preview: (
      <DemoRow>
        <div style={{ width: '100%' }}>
          <PageHeader as="h3" level="section" title="최근 활동" actions={<Button variant="default">전체 보기</Button>} />
        </div>
      </DemoRow>
    ),
  },
];

export default function PageHeaderCode() {
  return (
    <CodeTabShell live>
      {EXAMPLES.map((ex) => (
        <CodeExample key={ex.id} {...ex} />
      ))}
    </CodeTabShell>
  );
}
