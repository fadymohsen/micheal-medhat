import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { getCaseStudies, revalidateSite } from '@/lib/cms';
import { ensureSchema, query } from '@/lib/db';
import { CaseStudyInputSchema } from '@/lib/admin-schemas';

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const items = await getCaseStudies({ includeHidden: true });
  return NextResponse.json({ ok: true, items });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const parsed = CaseStudyInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || 'Invalid case study data.' },
      { status: 422 }
    );
  }
  const d = parsed.data;

  try {
    await ensureSchema();
    const maxOrderRes = await query<{ max: number | null }>(
      'SELECT MAX(sort_order) AS max FROM case_studies'
    );
    const sortOrder = d.sortOrder ?? (maxOrderRes.rows[0]?.max ?? -1) + 1;

    await query(
      `INSERT INTO case_studies (
        slug, sort_order, title, brand, sector, year, status, subtitle,
        hero, card_hero_alt, case_hero, case_hero_alt, notice,
        challenge, insight, idea, execution, role, source,
        is_public, link, gallery, source_text_heading, source_texts, custom_sections, featured_on_home, hidden
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8,
        $9, $10, $11, $12, $13,
        $14, $15, $16, $17::jsonb, $18, $19,
        $20, $21, $22::jsonb, $23, $24::jsonb, $25::jsonb, $26, $27
      )`,
      [
        d.slug,
        sortOrder,
        d.title,
        d.brand,
        d.sector,
        d.year,
        d.status,
        d.subtitle,
        d.hero,
        d.cardHeroAlt,
        d.caseHero || d.hero,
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
    revalidateSite();
    return NextResponse.json({ ok: true, slug: d.slug }, { status: 201 });
  } catch (err) {
    const msg = (err as { code?: string }).code === '23505'
      ? 'A case study with that slug already exists.'
      : 'Could not create case study.';
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
