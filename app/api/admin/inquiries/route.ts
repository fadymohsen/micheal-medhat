import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/auth';
import { getContactInquiries } from '@/lib/cms';
import { ensureSchema, query } from '@/lib/db';

const PatchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['new', 'read', 'archived']),
});

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const items = await getContactInquiries();
  return NextResponse.json({ ok: true, items });
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = PatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid status update.' }, { status: 422 });
  }
  await ensureSchema();
  await query('UPDATE contact_inquiries SET status = $2 WHERE id = $1', [
    parsed.data.id,
    parsed.data.status,
  ]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  if (!id) {
    return NextResponse.json({ ok: false, error: 'Missing inquiry id.' }, { status: 400 });
  }
  await ensureSchema();
  await query('DELETE FROM contact_inquiries WHERE id = $1', [id]);
  return NextResponse.json({ ok: true });
}
