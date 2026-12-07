import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getArchiveItems, revalidateSite } from '@/lib/cms';
import { ensureSchema, query } from '@/lib/db';
import { ArchiveInputSchema } from '@/lib/admin-schemas';

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const items = await getArchiveItems({ includeHidden: true });
  return NextResponse.json({ ok: true, items });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = ArchiveInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid archive item.' },
      { status: 422 }
    );
  }
  const d = parsed.data;

  try {
    await ensureSchema();
    const maxOrderRes = await query<{ max: number | null }>(
      'SELECT MAX(sort_order) AS max FROM archive_items'
    );
    const sortOrder = d.sortOrder ?? (maxOrderRes.rows[0]?.max ?? -1) + 1;

    await query(
      `INSERT INTO archive_items (
        id, sort_order, title, client, category, year, source, status,
        summary, image, card_alt, url, credit, note, public_ok, image_ok,
        gallery, custom_sections, hidden
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13, $14, $15, $16,
        $17::jsonb, $18::jsonb, $19
      )`,
      [
        d.id,
        sortOrder,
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
    revalidateSite();
    return NextResponse.json({ ok: true, id: d.id }, { status: 201 });
  } catch (err) {
    const msg =
      (err as { code?: string }).code === '23505'
        ? 'An archive item with that ID already exists.'
        : 'Could not create archive item.';
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
