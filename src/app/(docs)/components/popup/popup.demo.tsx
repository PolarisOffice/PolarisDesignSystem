'use client';

import { useState } from 'react';

import { Popup, Button, DatePicker, FormField, InputField, Select, Stack, Textarea } from '@polarisoffice/pds-react';

import s from './popup.module.css';

/**
 * 팝업은 화면 전체를 덮는 fixed 오버레이라 문서 안에 펼쳐 둘 수 없다 — 트리거로 열어 보게 한다.
 *
 * 데모는 각 예제별로 완결해 둔다. 서버 컴포넌트(`popup.code.tsx`)에서
 * 함수 prop 을 넘길 수 없기 때문이다(RSC 경계).
 */
function Trigger({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button variant="gray" size={40} onClick={onClick}>
      {label}
    </Button>
  );
}

export function TwoBtnDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label="삭제 확인 열기" onClick={() => setOpen(true)} />
      <Popup
        open={open}
        onClose={close}
        title="정말 삭제할까요?"
        footer={
          <>
            {/* Figma Web 변형의 보조 버튼은 Default(흰 배경 + line-neutral 보더) */}
            <Button variant="default" onClick={close}>
              취소
            </Button>
            <Button variant="delete" onClick={close}>
              삭제
            </Button>
          </>
        }
      >
        삭제된 데이터는 복구할 수 없습니다.
      </Popup>
    </>
  );
}

export function OneBtnDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label="안내 팝업 열기" onClick={() => setOpen(true)} />
      <Popup
        open={open}
        onClose={close}
        title="서비스 점검 안내"
        footer={
          <Button variant="primary" onClick={close}>
            확인
          </Button>
        }
      >
        6월 30일 02:00–04:00 서비스 점검이 예정되어 있습니다.
      </Popup>
    </>
  );
}

/** two — 버튼이 둘이어도 X 를 켤 수 있다(2.1.0) */
export function CloseXDemo({ two = false }: { two?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label={two ? '버튼 둘 팝업 열기' : '팝업 열기'} onClick={() => setOpen(true)} />
      <Popup
        open={open}
        onClose={close}
        closable
        title="Title"
        footer={
          <>
            {two && (
              <Button variant="default" onClick={close}>
                나중에
              </Button>
            )}
            <Button variant="primary" onClick={close}>
              하러가기
            </Button>
          </>
        }
      >
        Body 내용이 들어가는 영역입니다.
      </Popup>
    </>
  );
}

export function DontShowAgainDemo() {
  const [open, setOpen] = useState(false);
  const [skip, setSkip] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label="팝업 열기" onClick={() => setOpen(true)} />
      <Popup
        open={open}
        onClose={close}
        closable
        title="Title"
        dontShowAgain={skip}
        onDontShowAgainChange={setSkip}
        footer={
          <Button variant="primary" onClick={close}>
            확인
          </Button>
        }
      >
        Body 내용이 들어가는 영역입니다.
      </Popup>
    </>
  );
}

/** 짧은 입력 팝업 — 본문 아래 슬롯(content)에 입력칸 하나(2026-11-02, content 는 2026-11-26) */
export function ShortInputDemo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('하반기 사업 계획.pptx');
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label="이름 바꾸기 열기" onClick={() => setOpen(true)} />
      <Popup
        open={open}
        onClose={close}
        title="이름 바꾸기"
        content={<InputField aria-label="문서 이름" value={name} onChange={(e) => setName(e.target.value)} fullWidth />}
        footer={
          <>
            <Button variant="default" onClick={close}>
              취소
            </Button>
            <Button onClick={close}>바꾸기</Button>
          </>
        }
      >
        문서 이름을 새로 적어 주세요.
      </Popup>
    </>
  );
}

const PEOPLE = ['김하늘', '박서연', '최민준', '이도윤'].map((p) => ({ value: p, label: p }));

/** 넓은 팝업 — 입력칸 3개 이상(2026-11-02) */
export function WideDemo() {
  const [open, setOpen] = useState(false);
  const [due, setDue] = useState<Date | null>(null);
  const close = () => setOpen(false);
  return (
    <>
      <Trigger label="업무 추가 열기" onClick={() => setOpen(true)} />
      <Popup
        size="wide"
        open={open}
        onClose={close}
        title="업무 추가"
        footer={
          <>
            <Button variant="default" onClick={close}>
              취소
            </Button>
            <Button onClick={close}>추가</Button>
          </>
        }
      >
        <Stack gap="sm">
          <FormField label="업무 이름" required>
            <InputField placeholder="예: 11월 뉴스레터 기획" fullWidth />
          </FormField>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
            <FormField label="담당자">
              <Select options={PEOPLE} placeholder="고르세요" width="100%" />
            </FormField>
            <FormField label="마감일">
              <DatePicker value={due} onChange={setDue} width="100%" />
            </FormField>
          </div>
          <FormField label="설명" helper="무엇을 해야 하는지 적어 주세요.">
            <Textarea placeholder="자유롭게 적어 주세요." fullWidth />
          </FormField>
        </Stack>
      </Popup>
    </>
  );
}

/*
 * 펼쳐 둔 견본 — Design 탭 '입력이 있을 때'(2026-11-02). 열고 닫는 데모는 Code 탭에 있다.
 * 딤(fixed)은 popup.module.css 의 casePopup 이 문서 흐름에 앉히고, 그림이라 inert 로 둔다.
 */
function Preview({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.casePreview} data-anatomy-sample="" inert aria-hidden="true">
      {children}
    </div>
  );
}

export function ConfirmPreview() {
  return (
    <Preview>
      <Popup
        className={s.casePopup}
        title="정말 삭제할까요?"
        footer={
          <>
            <Button variant="default">취소</Button>
            <Button variant="delete">삭제</Button>
          </>
        }
      >
        삭제된 데이터는 복구할 수 없습니다.
      </Popup>
    </Preview>
  );
}

export function ShortInputPreview() {
  return (
    <Preview>
      <Popup
        className={s.casePopup}
        title="이름 바꾸기"
        content={<InputField aria-label="문서 이름" defaultValue="하반기 사업 계획.pptx" fullWidth />}
        footer={
          <>
            <Button variant="default">취소</Button>
            <Button>바꾸기</Button>
          </>
        }
      >
        문서 이름을 새로 적어 주세요.
      </Popup>
    </Preview>
  );
}

export function WidePreview() {
  return (
    <Preview>
      <Popup
        className={s.casePopup}
        size="wide"
        title="업무 추가"
        onClose={() => {}}
        footer={
          <>
            <Button variant="default">취소</Button>
            <Button>추가</Button>
          </>
        }
      >
        <Stack gap="sm">
          <FormField label="업무 이름" required>
            <InputField placeholder="예: 11월 뉴스레터 기획" fullWidth />
          </FormField>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
            <FormField label="담당자">
              <Select options={PEOPLE} placeholder="고르세요" width="100%" />
            </FormField>
            <FormField label="마감일">
              <DatePicker value={null} onChange={() => {}} width="100%" />
            </FormField>
          </div>
          <FormField label="설명" helper="무엇을 해야 하는지 적어 주세요.">
            <Textarea placeholder="자유롭게 적어 주세요." fullWidth />
          </FormField>
        </Stack>
      </Popup>
    </Preview>
  );
}
