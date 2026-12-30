'use client';

import { useEffect, useRef, useState } from 'react';

import { color, controlRadius, font, radius, motion } from '../../tokens.js';
import { useMedia } from '../table/cell.js';
import { withSupported } from '../../supported.js';
import { joinIds, useFormFieldControl } from '../form-field/context.js';
import { Button } from '../button/index.js';
import { IconButton } from '../icon-button/index.js';
import { ProgressBar } from '../progress-bar/index.js';
import { CloseIcon, FilePlusIcon } from '../../icons/index.js';

import type { CSSProperties, DragEvent } from 'react';
import type { FileUploadItem, FileUploadProps, FileUploadRejection, FileUploadSize } from './types.js';
import type { ButtonSize } from '../button/types.js';

/**
 * PDS Figma `Component/Action → File Upload` · `File Upload Item` (2026-12 신설).
 *
 * 브라우저 기본 파일 입력칸(파일 선택 · 선택된 파일 없음) 대신 쓴다. 파일 고르는 창은 숨긴 `<input type="file">`.
 * - dropzone: 높이 200 영역 전체가 버튼. 누르거나 끌어다 놓는다. 선 line-neutral 1 · radius-md,
 *   호버 interaction-hover 배경, 끌어다 올리면 accent 점선 + 8% 배경.
 * - field: 입력칸 + 오른쪽 [파일 선택](Button gray). 크기 lg 48 · md 40(기본) · sm 32 — Input Field 와 같다.
 *   선 line-neutral 1, 테두리 안쪽에서 버튼 위 · 아래 · 오른쪽이 모두 3.
 * 고른 파일은 아래에 한 줄씩 카드로 쌓는다(테두리 line-neutral · 모서리 12 · 사이 8) — 파일 그림 + 이름(Body3) + 종류 · 크기(Caption2),
 * 끝남 / 올리는 중 / 실패, X 로 뺀다(흐려지며 접힌다).
 * 목록 상태는 앱이 들고 있다(onSelect 로 받아 files 로 돌려준다).
 */
const DROPZONE_HEIGHT = 200;
/**
 * 입력칸형 크기 — 높이 · 왼쪽 여백은 같은 크기의 Input Field 와 같다. 버튼은 테두리 1 안쪽에서
 * 위 · 아래 · 오른쪽이 모두 3 이 되는 크기(높이 − 8)라 lg 40 · md 32 · sm 24 로 기존 Button 크기와 맞아떨어진다.
 */
const FIELD_SIZES: Record<FileUploadSize, { height: number; padX: number; button: ButtonSize }> = {
  lg: { height: 48, padX: 16, button: 40 },
  md: { height: 40, padX: 12, button: 32 },
  sm: { height: 32, padX: 10, button: 24 },
};
const DISABLED_OPACITY = 0.4;
/** duration-normal · ease-in-out 과 같은 값 — element.animate 는 var(--…) 를 받지 않아 숫자로 둔다 */
const REMOVE_TIMING: KeyframeAnimationOptions = { duration: 250, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' };

/** accept 문자열(`.pdf,image/*,application/zip`)에 맞는가 */
function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept.split(',').some((raw) => {
    const a = raw.trim().toLowerCase();
    if (!a) return false;
    if (a.startsWith('.')) return name.endsWith(a);
    if (a.endsWith('/*')) return type.startsWith(a.slice(0, -1));
    return type === a;
  });
}

const formatSize = (b: number) => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)}MB` : `${Math.max(1, Math.round(b / 1024))}KB`);
const kindOf = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toUpperCase() : '';
};

const text = (size: string, lineHeight: string, weight: number, c: string): CSSProperties => ({
  fontFamily: font.family,
  fontSize: size,
  lineHeight,
  fontWeight: weight,
  color: c,
});

/** 파일 그림 — Figma `24/file`(회색 문서 + 접힌 모서리 + 흰 줄). 줄 아이콘이 아니라 채운 그림이다 */
function FileGlyph() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden focusable="false" style={{ flexShrink: 0 }}>
      <path d="M20.061 23H4.939C4.422 23 4 22.556 4 22.014V1.987C4 1.444 4.422 1 4.939 1 6.119 1 15.998 1.003 15.998 1.003L21 6.002V22.014C21 22.556 20.577 23 20.061 23Z" fill="#B4B6B8" />
      <path d="M16 5.064C16 5.579 16.421 6 16.936 6H21L16 1V5.064Z" fill="#8C8C8C" />
      <path d="M7 7h8v1H7zM7 10h8v1H7zM7 13h5v1H7z" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * X 로 뺄 때 — 카드가 흐려진 뒤 자리가 접히고(duration-normal), 다 접히면 onRemove 를 부른다.
 * 동작 줄이기 설정이거나 animate 가 없는 환경(테스트 등)에서는 바로 부른다.
 */
function useRemoveMotion(id: string, onRemove?: (id: string) => void) {
  const ref = useRef<HTMLLIElement>(null);
  const leaving = useRef(false);
  // 접히는 동안 앱이 다시 그려져도 최신 onRemove 를 부른다(연달아 뺄 때 앞에서 뺀 파일이 되살아나지 않게)
  const latest = useRef(onRemove);
  useEffect(() => {
    latest.current = onRemove;
  });
  const remove = () => {
    const li = ref.current;
    if (leaving.current) return;
    if (!li?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      latest.current?.(id);
      return;
    }
    leaving.current = true;
    li.style.overflow = 'hidden';
    const { paddingTop, paddingBottom, borderTopWidth, borderBottomWidth } = getComputedStyle(li);
    const open = { height: `${li.offsetHeight}px`, paddingTop, paddingBottom, borderTopWidth, borderBottomWidth, marginBottom: '0px' };
    const running = [
      li.animate(
        [
          { ...open, opacity: 1 },
          { ...open, opacity: 0, offset: 0.4 },
          { height: '0px', paddingTop: '0px', paddingBottom: '0px', borderTopWidth: '0px', borderBottomWidth: '0px', marginBottom: '-8px', opacity: 0 },
        ],
        REMOVE_TIMING,
      ),
    ];
    // 마지막 한 장이면 입력칸과 목록 사이 8 도 같이 접는다
    const list = li.parentElement;
    if (list?.children.length === 1) running.push(list.animate([{ marginTop: '0px' }, { marginTop: '0px', offset: 0.4 }, { marginTop: '-8px' }], REMOVE_TIMING));
    running[0].onfinish = () => {
      latest.current?.(id);
      // 앱이 빼지 않았으면(확인 창에서 취소 등) 카드를 되돌린다
      setTimeout(() => {
        running.forEach((a) => a.cancel());
        li.style.overflow = '';
        leaving.current = false;
      }, 100);
    };
  };
  return { ref, remove };
}

function ItemRow({ item, onRemove, disabled }: { item: FileUploadItem; onRemove?: (id: string) => void; disabled?: boolean }) {
  const { ref, remove } = useRemoveMotion(item.id, onRemove);
  const status = item.status ?? 'done';
  const meta = [kindOf(item.name), item.size !== undefined ? formatSize(item.size) : ''].filter(Boolean).join(' · ');
  const small = text(font.caption2Size, font.caption2LineHeight, 400, color.labelAlternative);
  return (
    <li
      ref={ref}
      style={{
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '8px 8px 8px 12px',
        border: `1px solid ${color.lineNeutral}`,
        borderRadius: radius.md,
        background: color.backgroundBase,
        listStyle: 'none',
        margin: 0, // 앱 · 문서의 li 여백이 줄 사이 8 을 바꾸지 않게
      }}
    >
      <FileGlyph />
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: '1 1 auto', minWidth: 0 }}>
        <span style={{ ...text(font.body3Size, font.body3LineHeight, 500, color.labelNormal), overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.name}
        </span>
        {status === 'uploading' ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ flex: '0 1 240px', minWidth: 0 }}>
              <ProgressBar type="determinate" value={item.progress ?? 0} aria-label={`${item.name} 올리는 중`} />
            </span>
            <span style={{ ...small, flexShrink: 0, whiteSpace: 'nowrap' }}>올리는 중 {Math.round(item.progress ?? 0)}%</span>
          </span>
        ) : status === 'error' ? (
          <span role="alert" style={{ ...small, color: color.stateError }}>
            {item.error ?? '올리지 못했어요.'}
          </span>
        ) : (
          meta && <span style={small}>{meta}</span>
        )}
      </span>
      {onRemove && (
        <IconButton size={28} variant="ghost" icon={<CloseIcon />} aria-label={`${item.name} 빼기`} disabled={disabled} onClick={remove} />
      )}
    </li>
  );
}

function FileUploadBase({
  variant = 'field',
  size: sizeProp,
  accept,
  multiple = false,
  maxSize,
  files = [],
  onSelect,
  onRemove,
  title = '누르거나 파일을 끌어다 놓아 올리기',
  description,
  placeholder = '선택한 파일 없음',
  buttonLabel = '파일 선택',
  disabled = false,
  invalid = false,
  id,
  'aria-label': ariaLabel,
  className,
  style,
}: FileUploadProps) {
  const formField = useFormFieldControl();
  // 크기를 안 주면 Input Field 처럼 md, 767 이하는 lg
  const mobile = useMedia('(max-width: 767px)');
  const fs = FIELD_SIZES[sizeProp ?? (mobile ? 'lg' : 'md')] ?? FIELD_SIZES.md;
  const isInvalid = invalid || Boolean(formField?.invalid);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const take = (list: FileList | null) => {
    if (!list || disabled) return;
    const picked = Array.from(list).slice(0, multiple ? undefined : 1);
    const accepted: File[] = [];
    const rejected: FileUploadRejection[] = [];
    for (const f of picked) {
      if (!matchesAccept(f, accept)) rejected.push({ file: f, reason: 'type' });
      else if (maxSize !== undefined && f.size > maxSize) rejected.push({ file: f, reason: 'size' });
      else accepted.push(f);
    }
    onSelect?.(accepted, rejected);
  };
  const pick = () => !disabled && inputRef.current?.click();

  const controlId = id ?? formField?.id;
  const control = {
    id: controlId,
    disabled,
    'aria-label': ariaLabel,
    // FormField 안이면 제목 + 자기 글자로 읽게("첨부, 파일 선택"). htmlFor 만 두면 제목만 읽혀 버튼 글자가 사라진다
    'aria-labelledby': !ariaLabel && formField && controlId ? `${formField.labelId} ${controlId}` : undefined,
    'aria-invalid': isInvalid || undefined,
    'aria-describedby': joinIds(formField?.describedBy),
    'aria-required': formField?.required || undefined,
  };

  const dropHandlers = {
    onDragOver: (e: DragEvent) => {
      if (disabled) return;
      e.preventDefault();
      setDragging(true);
    },
    onDragLeave: (e: DragEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
    },
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      setDragging(false);
      take(e.dataTransfer.files);
    },
  };

  const input = (
    <input
      ref={inputRef}
      type="file"
      accept={accept}
      multiple={multiple}
      hidden
      tabIndex={-1}
      onChange={(e) => {
        take(e.target.files);
        e.target.value = ''; // 같은 파일을 다시 골라도 onChange 가 오게
      }}
    />
  );

  const list = files.length > 0 && (
    <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0 }}>
      {files.map((f) => (
        <ItemRow key={f.id} item={f} onRemove={onRemove} disabled={disabled} />
      ))}
    </ul>
  );

  const transition = `background-color ${motion.durationFast} ${motion.easeOut}, border-color ${motion.durationFast} ${motion.easeOut}`;

  if (variant === 'dropzone') {
    const accent = dragging;
    return (
      <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', ...style }}>
        {input}
        <button
          type="button"
          {...control}
          onClick={pick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          {...dropHandlers}
          style={{
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            width: '100%',
            minHeight: DROPZONE_HEIGHT,
            padding: '32px 16px',
            border: `1px ${accent ? 'dashed' : 'solid'} ${accent ? color.accentNormal : isInvalid ? color.stateError : color.lineNeutral}`,
            borderRadius: radius.md,
            background: accent
              ? `color-mix(in srgb, ${color.accentNormal} 8%, transparent)`
              : hovered && !disabled
                ? color.interactionHover
                : disabled
                  ? color.fillNeutral
                  : color.backgroundBase,
            cursor: disabled ? 'not-allowed' : 'pointer',
            textAlign: 'center',
            transition,
          }}
        >
          <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: disabled ? DISABLED_OPACITY : undefined }}>
            <FilePlusIcon size={32} style={{ color: accent ? color.accentNormal : hovered && !disabled ? color.labelNeutral : color.labelAssistive }} />
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={text(font.body2Size, font.body2LineHeight, 500, accent ? color.accentNormal : color.labelNeutral)}>
                {accent ? '여기에 놓으면 올라가요' : title}
              </span>
              {description && <span style={text(font.caption1Size, font.caption1LineHeight, 400, color.labelAssistive)}>{description}</span>}
            </span>
          </span>
        </button>
        {list}
      </div>
    );
  }

  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', ...style }}>
      {input}
      <div
        {...dropHandlers}
        style={{
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          height: fs.height,
          // 버튼 주변(위 · 아래 · 오른쪽)을 테두리 안쪽에서 모두 3 으로(2026-12 결정)
          padding: `0 3px 0 ${fs.padX}px`,
          border: `1px ${dragging ? 'dashed' : 'solid'} ${dragging ? color.accentNormal : isInvalid ? color.stateError : color.lineNeutral}`,
          borderRadius: controlRadius(fs.height),
          background: dragging ? `color-mix(in srgb, ${color.accentNormal} 8%, transparent)` : disabled ? color.fillNeutral : color.backgroundBase,
          transition,
        }}
      >
        <span
          style={{
            ...text(font.body2Size, font.body2LineHeight, 400, files.length ? color.labelNormal : color.labelAssistive),
            flex: '1 1 auto',
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            opacity: disabled ? DISABLED_OPACITY : undefined,
          }}
        >
          {files.length === 0 ? placeholder : `파일 ${files.length}개`}
        </span>
        <Button variant="gray" size={fs.button} {...control} onClick={pick}>
          {buttonLabel}
        </Button>
      </div>
      {list}
    </div>
  );
}

export const FileUpload = withSupported(FileUploadBase, { variant: ['dropzone', 'field'], size: ['lg', 'md', 'sm'], acceptsChildren: false });
