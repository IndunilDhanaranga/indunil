import { ADMIN_COOKIE_NAME, adminCookie, createAdminToken, isAdminConfigured, passwordsMatch } from '@/lib/admin-auth';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json({ error: 'Admin access is not configured on the server.' }, { status: 503 });
  }

  let password = '';
  try {
    const body = (await request.json()) as { password?: unknown };
    if (typeof body.password === 'string') password = body.password;
  } catch {
    return Response.json({ error: 'Enter your admin password.' }, { status: 400 });
  }

  if (!passwordsMatch(password)) {
    return Response.json({ error: 'That password is not correct.' }, { status: 401 });
  }

  const token = createAdminToken();
  if (!token) return Response.json({ error: 'Admin session is not configured.' }, { status: 503 });

  return Response.json(
    { ok: true },
    { headers: { 'Set-Cookie': adminCookie(token), 'Cache-Control': 'no-store' } },
  );
}

export async function DELETE() {
  return Response.json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`,
        'Cache-Control': 'no-store',
      },
    },
  );
}
