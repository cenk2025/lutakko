import { buildAppContent } from '@/lib/appContent';

export const dynamic = 'force-static';

/** Content feed for the iPhone and Android apps. Written to /app-content.json at build time. */
export function GET() {
  return Response.json(buildAppContent());
}
