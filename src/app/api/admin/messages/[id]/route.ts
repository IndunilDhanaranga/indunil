import { requestHasAdminSession } from '@/lib/admin-auth';
import { deleteMessage, setMessageRead } from '@/lib/messages';

export const runtime = 'nodejs';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!requestHasAdminSession(request)) {
    return Response.json({ error: 'Please sign in to manage messages.' }, { status: 401 });
  }

  let read: unknown;
  try {
    read = (await request.json()).read;
  } catch {
    return Response.json({ error: 'Invalid message update.' }, { status: 400 });
  }
  if (typeof read !== 'boolean') return Response.json({ error: 'Invalid message update.' }, { status: 400 });

  const { id } = await params;
  try {
    const message = await setMessageRead(id, read);
    if (!message) return Response.json({ error: 'Message not found.' }, { status: 404 });
    return Response.json({ message }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'The message could not be updated.' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!requestHasAdminSession(request)) {
    return Response.json({ error: 'Please sign in to manage messages.' }, { status: 401 });
  }

  const { id } = await params;
  try {
    const deleted = await deleteMessage(id);
    if (!deleted) return Response.json({ error: 'Message not found.' }, { status: 404 });
    return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'The message could not be deleted.' }, { status: 500 });
  }
}
