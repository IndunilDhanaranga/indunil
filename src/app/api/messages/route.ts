import { createMessage } from '@/lib/messages';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 25_000) {
    return Response.json({ error: 'Your message is too large.' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Please submit a valid message.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Please submit a valid message.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  if (typeof input.website === 'string' && input.website.trim()) {
    return Response.json({ ok: true }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  }

  if (!name || name.length > 120 || !email || email.length > 254 || !message || message.length > 5000) {
    return Response.json({ error: 'Please provide a name, valid email, and message under 5,000 characters.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  try {
    const saved = await createMessage({ name, email, message });
    return Response.json({ ok: true, id: saved.id }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Your message could not be saved right now. Please try again later.' }, { status: 500 });
  }
}
