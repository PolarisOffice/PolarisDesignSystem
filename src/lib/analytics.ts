import 'server-only';
import { createAnalytics } from '@pable/analytics/server';

/**
 * pable Analytics 서버 클라이언트 — 요청 보내기(/api/request) · MCP(/api/mcp)의 작업 기록에 쓴다.
 * 키(env `PABLE_ANALYTICS_SECRET_KEY`)가 없으면 아무것도 보내지 않는다 — 킷을 받아 직접 띄운 서버는 그대로다.
 * 키가 있어도 운영 빌드가 아니면 보내지 않고 콘솔에 `[pable-analytics]` 안내를 한 번 찍는다.
 */
export const analytics = createAnalytics();
