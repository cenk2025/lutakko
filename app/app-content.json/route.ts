import { buildAppContent } from '@/lib/appContent';

export const dynamic = 'force-static';

/** Content feed for the iOS app. Written to /app-content.json at build time. */
export function GET() {
  return Response.json(buildAppContent());
}
