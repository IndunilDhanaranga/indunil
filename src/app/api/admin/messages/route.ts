import { requestHasAdminSession } from '@/lib/admin-auth';
import { listMessages } from '@/lib/messages';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  if (!requestHasAdminSession(request)) {
    return Response.json({ error: 'Please sign in to view messages.' }, { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const messages = await listMessages();
    return Response.json({ messages }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'The message file could not be read.' }, { status: 500, headers: { 'Cache-Control': 'no-store' } });
  }
}
