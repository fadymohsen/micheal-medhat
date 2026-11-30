import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createSession,
  getClientIp,
  hasAnyAdminUser,
  hashPassword,
  setSessionCookie,
  verifySameOrigin,
} from '@/lib/auth';
import { ensureSchema, query } from '@/lib/db';

const SetupSchema = z.object({
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .max(128)
    .regex(/[A-Za-z]/, 'Password must include letters')
    .regex(/[0-9]/, 'Password must include a number'),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: 'Forbidden origin.' }, { status: 403 });
  }

  try {
    await ensureSchema();
    if (await hasAnyAdminUser()) {
      return NextResponse.json(
        { ok: false, error: 'Admin password is already set. Please sign in.' },
        { status: 403 }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = SetupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid password.' },
        { status: 422 }
      );
    }

    const id = 'owner';
    const passwordHash = hashPassword(parsed.data.password);

    await query(
      `INSERT INTO admin_users (id, email, name, password_hash)
       VALUES ($1, 'owner@local', 'Admin', $2)`,
      [id, passwordHash]
    );

    const ip = getClientIp(req);
    const ua = req.headers.get('user-agent') || '';
    const { token, expiresAt } = await createSession(id, ip, ua);
    await setSessionCookie(token, expiresAt);

    return NextResponse.json({
      ok: true,
      user: { id, email: 'owner@local', name: 'Admin' },
    });
  } catch (err) {
    console.error('[auth/setup]', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to complete setup.' },
      { status: 500 }
    );
  }
}
