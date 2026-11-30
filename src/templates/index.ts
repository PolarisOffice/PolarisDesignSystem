import type { ComponentType } from 'react';
import ListTemplate from './list';
import FormTemplate from './form';
import DetailTemplate from './detail';
import SettingsTemplate from './settings';
import LibraryTemplate from './library';
import DashboardTemplate from './dashboard';
import ResultTemplate from './result';
import LandingTemplate from './landing';
import BoardTemplate from './board';
import FooterTemplate from './footer';

/** slug → 템플릿 화면. 미리보기 화면(/template-view/[slug])이 쓴다. state 는 템플릿마다 받는 값이 달라 문자열로 넘긴다 */
export const TEMPLATE_SCREENS = {
  list: ListTemplate,
  form: FormTemplate,
  detail: DetailTemplate,
  settings: SettingsTemplate,
  library: LibraryTemplate,
  dashboard: DashboardTemplate,
  result: ResultTemplate,
  landing: LandingTemplate,
  board: BoardTemplate,
  footer: FooterTemplate,
} as unknown as Record<string, ComponentType<{ state?: string }>>;
