import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  clearFailedLogins,
  createSession,
  ensureOwnerUser,
  getClientIp,
  isEnvPasswordMode,
  isLoginRateLimited,
  recordFailedLogin,
  setSessionCookie,
  verifyEnvPassword,
  verifyPassword,
  verifySameOrigin,
} from '@/lib/auth';
import { ensureSchema, query } from '@/lib/db';

const LoginSchema = z.object({
  password: z.string().min(1, 'Password is required').max(128),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: 'Forbidden origin.' }, { status: 403 });
  }

  const ip = getClientIp(req);
  if (isLoginRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many failed attempts. Please wait 15 minutes.' },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your password.' },
      { status: 422 }
    );
  }

  try {
    await ensureSchema();

    let user: { id: string; email: string; name: string } | null = null;

    if (isEnvPasswordMode()) {
      if (!verifyEnvPassword(parsed.data.password)) {
        recordFailedLogin(ip);
        return NextResponse.json({ ok: false, error: 'Incorrect password.' }, { status: 401 });
      }
      user = await ensureOwnerUser();
    } else {
      const res = await query<{
        id: string;
        email: string;
        name: string;
        password_hash: string;
      }>('SELECT id, email, name, password_hash FROM admin_users ORDER BY created_at ASC LIMIT 1');

      const row = res.rows[0];
      if (!row || !verifyPassword(parsed.data.password, row.password_hash)) {
        recordFailedLogin(ip);
        return NextResponse.json({ ok: false, error: 'Incorrect password.' }, { status: 401 });
      }
      user = { id: row.id, email: row.email, name: row.name };
    }

    clearFailedLogins(ip);
    const ua = req.headers.get('user-agent') || '';
    const { token, expiresAt } = await createSession(user.id, ip, ua);
    await setSessionCookie(token, expiresAt);

    return NextResponse.json({ ok: true, user });
  } catch (err) {
    console.error('[auth/login]', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to sign in right now.' },
      { status: 500 }
    );
  }
}
