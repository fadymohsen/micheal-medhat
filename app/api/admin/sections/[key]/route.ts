import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import {
  getAboutContent,
  getBrandsContent,
  getCareerRoles,
  getContactPageContent,
  getExperiencePageContent,
  getExpertisePageContent,
  getGlobalContent,
  getHomeContent,
  getInsightsPageContent,
  getPrivacyPageContent,
  getWorkPageContent,
  writeSection,
  type SectionKey,
} from '@/lib/cms';

const VALID_KEYS = new Set<SectionKey>([
  'global',
  'home',
  'work',
  'about',
  'experience',
  'expertise',
  'insights',
  'contact',
  'privacy',
  'brands',
  'career_roles',
]);

async function loadSection(key: SectionKey) {
  switch (key) {
    case 'global':
      return getGlobalContent();
    case 'home':
      return getHomeContent();
    case 'work':
      return getWorkPageContent();
    case 'about':
      return getAboutContent();
    case 'experience':
      return getExperiencePageContent();
    case 'expertise':
      return getExpertisePageContent();
    case 'insights':
      return getInsightsPageContent();
    case 'contact':
      return getContactPageContent();
    case 'privacy':
      return getPrivacyPageContent();
    case 'brands':
      return getBrandsContent();
    case 'career_roles':
      return getCareerRoles();
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ key: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { key } = await context.params;
  if (!VALID_KEYS.has(key as SectionKey)) {
    return NextResponse.json({ ok: false, error: 'Unknown section key.' }, { status: 404 });
  }
  const data = await loadSection(key as SectionKey);
  return NextResponse.json({ ok: true, key, data });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ key: string }> }
) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { key } = await context.params;
  if (!VALID_KEYS.has(key as SectionKey)) {
    return NextResponse.json({ ok: false, error: 'Unknown section key.' }, { status: 404 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object' || !('data' in body)) {
    return NextResponse.json({ ok: false, error: 'Invalid payload.' }, { status: 400 });
  }
  const serialized = JSON.stringify(body.data);
  if (serialized.length > 500_000) {
    return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
  }

  try {
    await writeSection(key as SectionKey, body.data);
    return NextResponse.json({ ok: true, key });
  } catch (err) {
    console.error(`[sections/${key}]`, err);
    return NextResponse.json({ ok: false, error: 'Failed to save section.' }, { status: 500 });
  }
}
