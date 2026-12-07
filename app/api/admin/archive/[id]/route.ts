import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { revalidateSite } from '@/lib/cms';
import { ensureSchema, query } from '@/lib/db';
import { ArchiveInputSchema } from '@/lib/admin-schemas';

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = ArchiveInputSchema.safeParse({ ...body, id });
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid archive item.' },
      { status: 422 }
    );
  }
  const d = parsed.data;

  try {
    await ensureSchema();
    const res = await query(
      `UPDATE archive_items SET
        sort_order = COALESCE($2, sort_order),
        title = $3,
        client = $4,
        category = $5,
        year = $6,
        source = $7,
        status = $8,
        summary = $9,
        image = $10,
        card_alt = $11,
        url = $12,
        credit = $13,
        note = $14,
        public_ok = $15,
        image_ok = $16,
        gallery = $17::jsonb,
        custom_sections = $18::jsonb,
        hidden = $19,
        updated_at = NOW()
      WHERE id = $1`,
      [
        id,
        d.sortOrder ?? null,
        d.title,
        d.client,
        d.category,
        d.year,
        d.source,
        d.status,
        d.summary,
        d.image,
        d.cardAlt,
        d.url,
        d.credit,
        d.note,
        d.public_ok,
        Boolean(d.image),
        JSON.stringify(d.gallery),
        JSON.stringify(d.customSections),
        d.hidden,
      ]
    );
    if (res.rowCount === 0) {
      return NextResponse.json({ ok: false, error: 'Archive item not found.' }, { status: 404 });
    }
    revalidateSite();
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error('[archive/put]', err);
    return NextResponse.json({ ok: false, error: 'Could not update archive item.' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  if (typeof body?.hidden !== 'boolean') {
    return NextResponse.json({ ok: false, error: 'Invalid hidden value.' }, { status: 422 });
  }
  await ensureSchema();
  const res = await query(
    'UPDATE archive_items SET hidden = $2, updated_at = NOW() WHERE id = $1',
    [id, body.hidden]
  );
  if (res.rowCount === 0) {
    return NextResponse.json({ ok: false, error: 'Archive item not found.' }, { status: 404 });
  }
  revalidateSite();
  return NextResponse.json({ ok: true, id, hidden: body.hidden });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  await ensureSchema();
  await query('DELETE FROM archive_items WHERE id = $1', [id]);
  revalidateSite();
  return NextResponse.json({ ok: true });
}
