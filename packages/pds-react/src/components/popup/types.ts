import type { ReactNode } from 'react';

export interface PopupProps {
  /** 열림 상태. false 면 아무것도 그리지 않는다 */
  open?: boolean;
  /**
   * 폭. 기본(400, 좁은 화면은 좌우 16 을 남기고 채움)은 확인 · 짧은 입력(입력칸 1~2개).
   * `'wide'`(480)는 입력칸이 3개 이상인 짧은 작업(업무 추가 · 송장 등록) — 오른쪽 위 X, 본문만 스크롤,
   * 버튼 줄 위 구분선, 바깥(딤)을 눌러도 닫히지 않는다. 설명 · 첨부까지 있는 긴 입력은 입력 폼 화면(FormTemplate)
   */
  size?: 'default' | 'wide';
  /** 제목. 한 줄로 끝내고, 길어지면 본문으로 내린다 */
  title: ReactNode;
  /** 제목 아래 한 줄 설명 — `size="wide"` 에서만 그린다 */
  description?: ReactNode;
  /** 본문 글자 — 무엇이 일어나는지 사실만 적는다(Figma Show body). 넓은 팝업은 <FormField> 를 <Stack gap="sm"> 으로 차례로 */
  children?: ReactNode;
  /**
   * 본문 아래 슬롯 — 입력칸 같은 컴포넌트를 넣는다(Figma Show content). 본문 글자 아래 · 버튼 위에 놓이고,
   * 항목 사이는 16. 글자 없이 입력칸만 둘 때는 children 을 비운다. 예: 대화 이름 바꾸기 팝업의 <InputField>
   */
  content?: ReactNode;
  /**
   * 버튼 영역. 2개까지가 기본이다. 삭제 같은 보조 동작이 따로 있을 때만 3개 — [보조] [취소] [주 버튼] 순서로 주면 첫 버튼이 왼쪽 끝으로 간다.
   * 4개 이상이면 화면 설계를 다시 본다.
   * 기본 폭은 팝업이 버튼을 32 로 맞추고, 넓은 팝업은 크기를 정하지 않는다(기본 40). [취소] [주 버튼] 순서
   */
  footer?: ReactNode;
  /**
   * 우상단 X 버튼. **기본 꺼짐** — 버튼 레이블이 '닫기'/'확인' 이면 그 버튼이
   * 이미 닫는 수단이라 X 를 넣지 않는다. 레이블이 다른 액션일 때만 켠다.
   * 버튼 개수와 상관없이 켤 수 있다(버튼 둘 · 셋도 제목 오른쪽에 X).
   */
  closable?: boolean;
  /** 닫는 방법. Esc·딤 클릭이 여기 연결된다(넓은 팝업은 Esc · 오른쪽 위 X 만 — 딤 클릭으로는 닫지 않는다) */
  onClose?: () => void;
  /** '다시 보지 않기' 체크 상태. 넘기면 체크박스가 보인다 */
  dontShowAgain?: boolean;
  onDontShowAgainChange?: (checked: boolean) => void;
  /** 접근성 — 제목을 가리키는 id 를 직접 주고 싶을 때만 */
  id?: string;
  className?: string;
}
