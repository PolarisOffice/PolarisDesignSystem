import type { SVGProps } from 'react';

/**
 * 문서 예제가 아이콘 자리를 보여줄 때 쓰는 최소 세트.
 * 표(Table)의 검색·필터·정렬·페이지 이동이 쓰는 아이콘도 여기 함께 둔다.
 *
 * PDS 아이콘 시스템 전체가 아니다 — 디자인의 아이콘 라이브러리를 받으면 그쪽으로
 * 대체한다. 크기·색은 부모를 따른다(`currentColor`, `1em`).
 *
 * 모든 경로는 Figma Icon 세트(Icon 페이지 3811:4140) 24px 경로다 — 2026-11-24 다시 맞춤(올리비아 11/20 개정).
 * 피그마 아이콘을 고치면 그 Type 의 Size=24 벡터 경로를 24 격자 좌표로 옮겨 온다.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

const base = (size: IconProps['size']) => ({
  width: size ?? '1.25em',
  height: size ?? '1.25em',
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
});

// 모든 아이콘의 획 속성 — Figma Icon 세트 24px 기준 굵기 1.5, 둥근 끝 · 모서리
const stroke = {
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function DownloadIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 16.645V3M5.793 10.839L12 16.645L18.207 10.839M21 21H3" {...stroke} />
    </svg>
  );
}

export function UserIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="12" cy="12" r="10" {...stroke} />
      <circle cx="12" cy="10" r="3" {...stroke} />
      <path d="M7 20.662V19C7 18.47 7.211 17.961 7.586 17.586C7.961 17.211 8.47 17 9 17H15C15.53 17 16.039 17.211 16.414 17.586C16.789 17.961 17 18.47 17 19V20.662" {...stroke} />
    </svg>
  );
}


export function SearchIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M21 21L17.158 17.158M19.583 11.291C19.583 15.871 15.871 19.583 11.291 19.583C6.712 19.583 3 15.871 3 11.291C3 6.712 6.712 3 11.291 3C15.871 3 19.583 6.712 19.583 11.291Z" {...stroke} />
    </svg>
  );
}

/** 날짜 선택기 입력칸 앞 아이콘 — Figma Icon 세트 calendar-days(달력 + 날짜 점 6개) */
export function CalendarIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="2" {...stroke} />
      <path d="M8 2V5M16 2V5M3 9H21M8 13H8.01M12 13H12.01M16 13H16.01M8 17H8.01M12 17H12.01M16 17H16.01" {...stroke} />
    </svg>
  );
}

export function CloseIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M18 6L6 18M6 6L18 18" {...stroke} />
    </svg>
  );
}

/** 파일 더하기 — 문서 + 오른쪽 아래 더하기. File Upload 영역형에서 쓴다(Figma Icon file-plus) */
export function FilePlusIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path
        d="M11 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8M14 2c.317 0 .631.061.924.182.293.121.558.3.782.524l3.588 3.588c.224.224.402.49.524.782.121.293.182.607.182.924M14 2v5a1 1 0 0 0 1 1h5M20 8v5M14 19h6M17 16v6"
        {...stroke}
      />
    </svg>
  );
}

export function ChevronLeftIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M15 18L9 12L15 6" {...stroke} />
    </svg>
  );
}

export function ChevronRightIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M9 18L15 12L9 6" {...stroke} />
    </svg>
  );
}

export function ChevronDownIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M6 9L12 15L18 9" {...stroke} />
    </svg>
  );
}

/** 깔때기. */
export function FilterIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M10 20C10 20.186 10.051 20.368 10.149 20.526C10.247 20.684 10.386 20.812 10.553 20.895L12.553 21.895C12.705 21.971 12.875 22.007 13.045 21.999C13.215 21.992 13.381 21.941 13.526 21.851C13.671 21.761 13.79 21.636 13.873 21.487C13.956 21.338 14 21.17 14 21V14C14 13.504 14.184 13.027 14.517 12.659L21.74 4.67C21.869 4.527 21.954 4.349 21.985 4.158C22.015 3.967 21.99 3.772 21.912 3.595C21.833 3.418 21.705 3.268 21.544 3.162C21.382 3.057 21.193 3 21 3H3C2.806 3 2.617 3.056 2.455 3.162C2.293 3.267 2.165 3.417 2.086 3.594C2.008 3.771 1.982 3.966 2.012 4.157C2.043 4.348 2.128 4.526 2.258 4.67L9.483 12.659C9.815 13.027 9.999 13.504 10 14V20Z" {...stroke} />
    </svg>
  );
}

/** 정렬 없음 — 위·아래 셰브론을 쌓은 ↕ 모양. */
export function SortIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M7 15L12 20L17 15M7 9L12 4L17 9" {...stroke} />
    </svg>
  );
}

/** 오름차순 — 위 화살표. */
export function SortAscIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M19 12L12 5L5 12M12 5V19" {...stroke} />
    </svg>
  );
}

/** 내림차순 — 아래 화살표. */
export function SortDescIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M12 5V19M5 12L12 19L19 12" {...stroke} />
    </svg>
  );
}

/** 햄버거 — 좁은 화면에서 GNB 메뉴·LNB 서랍을 연다 */
export function MenuIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path d="M4 5H20M4 12H20M4 19H20" {...stroke} />
    </svg>
  );
}

/** 더보기(⋯) — Card 오른쪽 위 동작 등. Figma Icon 세트 ellipsis 24(반지름 1 점 셋 + 획 1.5, 가운데 5 · 12 · 19) */
export function MoreIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <circle cx="5" cy="12" r="1" fill="currentColor" {...stroke} />
      <circle cx="12" cy="12" r="1" fill="currentColor" {...stroke} />
      <circle cx="19" cy="12" r="1" fill="currentColor" {...stroke} />
    </svg>
  );
}
