import { NextResponse } from 'next/server';
import { getAdminSession, hasAnyAdminUser } from '@/lib/auth';
import { hasDatabase } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!hasDatabase()) {
    return NextResponse.json(
      { ok: false, error: 'Database is not configured.' },
      { status: 503 }
    );
  }
  try {
    const [initialized, user] = await Promise.all([hasAnyAdminUser(), getAdminSession()]);
    return NextResponse.json({ ok: true, initialized, user });
  } catch (err) {
    console.error('[auth/status]', err);
    return NextResponse.json(
      { ok: false, error: 'Could not reach database.' },
      { status: 500 }
    );
  }
}
