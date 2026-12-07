import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { revalidateSite } from '@/lib/cms';
import { ensureSchema, query } from '@/lib/db';
import { CaseStudyInputSchema } from '@/lib/admin-schemas';

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = CaseStudyInputSchema.safeParse({ ...body, slug });
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid case study data.' },
      { status: 422 }
    );
  }
  const d = parsed.data;

  try {
    await ensureSchema();
    const res = await query(
      `UPDATE case_studies SET
        sort_order = COALESCE($2, sort_order),
        title = $3,
        brand = $4,
        sector = $5,
        year = $6,
        status = $7,
        subtitle = $8,
        hero = $9,
        card_hero_alt = $10,
        case_hero = $11,
        case_hero_alt = $12,
        notice = $13,
        challenge = $14,
        insight = $15,
        idea = $16,
        execution = $17::jsonb,
        role = $18,
        source = $19,
        is_public = $20,
        link = $21,
        gallery = $22::jsonb,
        source_text_heading = $23,
        source_texts = $24::jsonb,
        custom_sections = $25::jsonb,
        featured_on_home = $26,
        hidden = $27,
        updated_at = NOW()
      WHERE slug = $1`,
      [
        slug,
        d.sortOrder ?? null,
        d.title,
        d.brand,
        d.sector,
        d.year,
        d.status,
        d.subtitle,
        d.hero,
        d.cardHeroAlt,
        d.caseHero,
        d.caseHeroAlt,
        d.notice,
        d.challenge,
        d.insight,
        d.idea,
        JSON.stringify(d.execution),
        d.role,
        d.source,
        d.public,
        d.link,
        JSON.stringify(d.gallery),
        d.sourceTextHeading,
        JSON.stringify(d.sourceTexts),
        JSON.stringify(d.customSections),
        d.featuredOnHome,
        d.hidden,
      ]
    );
    if (res.rowCount === 0) {
      return NextResponse.json({ ok: false, error: 'Case study not found.' }, { status: 404 });
    }
    revalidateSite();
    return NextResponse.json({ ok: true, slug });
  } catch (err) {
    console.error('[case-studies/put]', err);
    return NextResponse.json({ ok: false, error: 'Could not update case study.' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  const body = await req.json().catch(() => null);
  if (typeof body?.hidden !== 'boolean') {
    return NextResponse.json({ ok: false, error: 'Invalid hidden value.' }, { status: 422 });
  }
  await ensureSchema();
  const res = await query(
    'UPDATE case_studies SET hidden = $2, updated_at = NOW() WHERE slug = $1',
    [slug, body.hidden]
  );
  if (res.rowCount === 0) {
    return NextResponse.json({ ok: false, error: 'Case study not found.' }, { status: 404 });
  }
  revalidateSite();
  return NextResponse.json({ ok: true, slug, hidden: body.hidden });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  await ensureSchema();
  await query('DELETE FROM case_studies WHERE slug = $1', [slug]);
  revalidateSite();
  return NextResponse.json({ ok: true });
}
