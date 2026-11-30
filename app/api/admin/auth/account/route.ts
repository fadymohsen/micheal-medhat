import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { hashPassword, isEnvPasswordMode, requireAdmin, verifyPassword } from '@/lib/auth';
import { ensureSchema, query } from '@/lib/db';

const PasswordPatchSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required').max(128),
  newPassword: z
    .string()
    .min(10, 'New password must be at least 10 characters')
    .max(128)
    .regex(/[A-Za-z]/, 'Password must include letters')
    .regex(/[0-9]/, 'Password must include a number'),
});

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (isEnvPasswordMode()) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Password is managed via the ADMIN_PASSWORD environment variable in Vercel.',
      },
      { status: 400 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = PasswordPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid password.' },
      { status: 422 }
    );
  }

  await ensureSchema();
  const existing = await query<{ password_hash: string }>(
    'SELECT password_hash FROM admin_users WHERE id = $1 LIMIT 1',
    [admin.id]
  );
  if (!existing.rows[0] || !verifyPassword(parsed.data.currentPassword, existing.rows[0].password_hash)) {
    return NextResponse.json(
      { ok: false, error: 'Current password is incorrect.' },
      { status: 403 }
    );
  }

  const nextHash = hashPassword(parsed.data.newPassword);

  await query(
    `UPDATE admin_users
     SET password_hash = $1, updated_at = NOW()
     WHERE id = $2`,
    [nextHash, admin.id]
  );

  return NextResponse.json({ ok: true, user: admin });
}
