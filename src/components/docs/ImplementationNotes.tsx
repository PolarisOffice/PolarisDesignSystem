import { H2 } from './Heading';

/**
 * Code 탭 끝 — prop 이름·값이 드는 구현 규칙. Design 탭 Guidelines 는 사람이 읽는 말로만 쓰고
 * (2026-10-12 결정: Design 탭에는 px·토큰·prop 을 두지 않는다), 코드로 옮길 때 필요한 이름은 여기에 둔다.
 * 데이터 이름을 `*_CODE_RULES` 로 두면 pds.md 생성기가 가이드라인으로 함께 싣는다(AI 는 둘 다 본다).
 */
export default function ImplementationNotes({ items }: { items: readonly string[] }) {
  return (
    <>
      <H2>Implementation Notes</H2>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </>
  );
}
