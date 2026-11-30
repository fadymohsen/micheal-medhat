import { NextRequest, NextResponse } from 'next/server';
import { revokeCurrentSession, verifySameOrigin } from '@/lib/auth';

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ ok: false, error: 'Forbidden origin.' }, { status: 403 });
  }
  await revokeCurrentSession();
  return NextResponse.json({ ok: true });
}
