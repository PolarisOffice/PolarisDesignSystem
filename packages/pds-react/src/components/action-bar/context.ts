'use client';

import { createContext, useContext } from 'react';

import type { ButtonSize } from '../button/types.js';

/** ActionBar 안의 Button 이 크기·폭을 받는다 — 데스크톱 40, 모바일 48 꽉 채움 */
export const ActionBarContext = createContext<{ size: ButtonSize; fill: boolean } | null>(null);

export const useActionBar = () => useContext(ActionBarContext);
