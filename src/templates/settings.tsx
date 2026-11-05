'use client';

import { useState } from 'react';
import {
  AppShell,
  Gnb,
  IconButton,
  SearchIcon,
  SegmentControl,
  Select,
  Toggle,
  UserIcon,
  SettingsTemplate,
} from '@polarisoffice/pds-react';

/**
 * 템플릿 · 설정
 * 바꾸면 바로 적용되는 설정 화면. 저장 버튼을 두지 않는다.
 * 화면 틀 1(GNB 가운데 메뉴). 행 오른쪽 컨트롤은 설정 행 크기(작게)로 맞춘다.
 */

const LANGUAGES = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
];

export default function SettingsScreen() {
  const [mail, setMail] = useState(true);
  const [digest, setDigest] = useState(false);
  const [comment, setComment] = useState(true);
  const [theme, setTheme] = useState('system');
  const [lang, setLang] = useState('ko');

  return (
    <AppShell
      gnb={
        <Gnb
          brand={<span>업무 지원</span>}
          items={[
            { label: '홈', href: '#' },
            { label: '신청', href: '#' },
            { label: '결재', href: '#' },
            { label: '설정', href: '#', active: true },
          ]}
          actions={
            <>
              <IconButton size={32} aria-label="검색" icon={<SearchIcon size={18} />} />
              <IconButton size={32} aria-label="내 정보" icon={<UserIcon size={18} />} />
            </>
          }
        />
      }
    >
      <SettingsTemplate
        title="설정"
        description="바꾸면 바로 적용돼요."
        groups={[
          {
            title: '알림',
            rows: [
              { title: '이메일 알림', description: '결재 요청 · 승인 결과를 메일로 받아요', trailing: <Toggle checked={mail} onChange={setMail} aria-label="이메일 알림" /> },
              { title: '주간 요약', description: '월요일 아침에 지난주 내역을 모아 보내요', trailing: <Toggle checked={digest} onChange={setDigest} aria-label="주간 요약" /> },
              { title: '새 댓글', trailing: <Toggle checked={comment} onChange={setComment} aria-label="새 댓글" /> },
            ],
          },
          {
            title: '화면',
            rows: [
              {
                title: '테마',
                trailing: (
                  <SegmentControl
                    variant="outlined"
                    size="sm"
                    layout="hug"
                    value={theme}
                    onChange={setTheme}
                    items={[{ value: 'light', label: '라이트' }, { value: 'dark', label: '다크' }, { value: 'system', label: '시스템' }]}
                  />
                ),
              },
              { title: '언어', trailing: <Select size="sm" width={128} options={LANGUAGES} value={lang} onChange={setLang} aria-label="언어" /> },
            ],
          },
          {
            title: '계정',
            rows: [
              { title: '비밀번호 바꾸기', chevron: true, href: '#' },
              { title: '연결된 계정', description: 'Google · Microsoft', chevron: true, href: '#' },
            ],
          },
        ]}
      />
    </AppShell>
  );
}
