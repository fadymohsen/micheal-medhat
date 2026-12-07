import { revalidatePath } from 'next/cache';
import { ensureSchema, hasDatabase, query } from './db';
import featuredRaw from '../data/featured-case-studies.json';
import inventoryRaw from '../data/full-project-inventory.json';
import brandsRaw from '../data/brands.json';
import careerRaw from '../data/career-experience.json';
import type { CaseStudy, ArchiveItem, BrandGroup, CareerRole, GalleryItem, CustomSection } from './types';
import {
  DEFAULT_GLOBAL,
  DEFAULT_HOME,
  DEFAULT_WORK,
  DEFAULT_ABOUT,
  DEFAULT_EXPERIENCE,
  DEFAULT_EXPERTISE,
  DEFAULT_INSIGHTS,
  DEFAULT_CONTACT,
  DEFAULT_PRIVACY,
  DEFAULT_FEATURED_HOME_SLUGS,
  buildDefaultBrands,
  type GlobalContent,
  type HomeContent,
  type WorkPageContent,
  type AboutContent,
  type ExperiencePageContent,
  type ExpertisePageContent,
  type InsightsPageContent,
  type ContactPageContent,
  type PrivacyPageContent,
  type BrandsPageContent,
} from './site-defaults';

export interface CaseStudyRecord extends CaseStudy {
  sortOrder?: number;
  featuredOnHome?: boolean;
}

export interface ArchiveRecord extends ArchiveItem {
  sortOrder?: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  opportunity: string;
  message: string;
  status: 'new' | 'read' | 'archived';
  createdAt: string;
}

export type SectionKey =
  | 'global'
  | 'home'
  | 'work'
  | 'about'
  | 'experience'
  | 'expertise'
  | 'insights'
  | 'contact'
  | 'privacy'
  | 'brands'
  | 'career_roles';

async function readSection<T>(key: SectionKey, fallback: T): Promise<T> {
  if (!hasDatabase()) return fallback;
  try {
    await ensureSchema();
    const res = await query<{ data: T }>('SELECT data FROM site_sections WHERE key = $1', [key]);
    if (!res.rows[0]?.data) return fallback;
    if (Array.isArray(fallback)) return res.rows[0].data;
    return { ...fallback, ...(res.rows[0].data as Record<string, unknown>) } as T;
  } catch (err) {
    console.error(`[cms] Failed reading section "${key}":`, (err as Error).message);
    return fallback;
  }
}

export async function writeSection(key: SectionKey, data: unknown): Promise<void> {
  await ensureSchema();
  await query(
    `INSERT INTO site_sections (key, data, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
    [key, JSON.stringify(data)]
  );
  revalidateSite();
}

export function revalidateSite(): void {
  const paths = [
    '/',
    '/work',
    '/brands',
    '/expertise',
    '/experience',
    '/about',
    '/insights',
    '/contact',
    '/privacy',
  ];
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {}
  }
  try {
    revalidatePath('/case-studies/[slug]', 'page');
    revalidatePath('/archive/[slug]', 'page');
  } catch {}
}

// ─── Typed Section Getters ───────────────────────────────────────────────────

export const getGlobalContent = () => readSection<GlobalContent>('global', DEFAULT_GLOBAL);
export const getHomeContent = () => readSection<HomeContent>('home', DEFAULT_HOME);
export const getWorkPageContent = () => readSection<WorkPageContent>('work', DEFAULT_WORK);
export const getAboutContent = () => readSection<AboutContent>('about', DEFAULT_ABOUT);
export const getExperiencePageContent = () =>
  readSection<ExperiencePageContent>('experience', DEFAULT_EXPERIENCE);
export const getExpertisePageContent = () =>
  readSection<ExpertisePageContent>('expertise', DEFAULT_EXPERTISE);
export const getInsightsPageContent = () =>
  readSection<InsightsPageContent>('insights', DEFAULT_INSIGHTS);
export const getContactPageContent = () =>
  readSection<ContactPageContent>('contact', DEFAULT_CONTACT);
export const getPrivacyPageContent = () =>
  readSection<PrivacyPageContent>('privacy', DEFAULT_PRIVACY);
export const getBrandsContent = () =>
  readSection<BrandsPageContent>('brands', buildDefaultBrands(brandsRaw as BrandGroup[]));
export const getCareerRoles = () =>
  readSection<CareerRole[]>('career_roles', careerRaw as CareerRole[]);

// ─── Case Studies ────────────────────────────────────────────────────────────

interface CaseStudyRow {
  slug: string;
  sort_order: number;
  title: string;
  brand: string;
  sector: string;
  year: string;
  status: string;
  subtitle: string;
  hero: string;
  card_hero_alt: string;
  case_hero: string;
  case_hero_alt: string;
  notice: string;
  challenge: string;
  insight: string;
  idea: string;
  execution: string[];
  role: string;
  source: string;
  is_public: boolean;
  link: string;
  gallery: GalleryItem[];
  source_text_heading: string;
  source_texts: string[];
  custom_sections?: CustomSection[];
  featured_on_home: boolean;
  hidden?: boolean;
}

function mapCaseStudyRow(r: CaseStudyRow): CaseStudyRecord {
  return {
    slug: r.slug,
    sortOrder: r.sort_order,
    title: r.title,
    brand: r.brand,
    sector: r.sector,
    year: r.year,
    status: r.status,
    subtitle: r.subtitle,
    hero: r.hero,
    cardHeroAlt: r.card_hero_alt,
    caseHero: r.case_hero,
    caseHeroAlt: r.case_hero_alt,
    notice: r.notice,
    challenge: r.challenge,
    insight: r.insight,
    idea: r.idea,
    execution: Array.isArray(r.execution) ? r.execution : [],
    role: r.role,
    source: r.source,
    public: r.is_public,
    link: r.link,
    gallery: Array.isArray(r.gallery) ? r.gallery : [],
    sourceTextHeading: r.source_text_heading,
    sourceTexts: Array.isArray(r.source_texts) ? r.source_texts : [],
    customSections: Array.isArray(r.custom_sections) ? r.custom_sections : [],
    featuredOnHome: r.featured_on_home,
    hidden: Boolean(r.hidden),
  };
}

export async function getCaseStudies(options?: {
  includeHidden?: boolean;
}): Promise<CaseStudyRecord[]> {
  const includeHidden = Boolean(options?.includeHidden);
  if (!hasDatabase()) {
    const homeSet = new Set(DEFAULT_FEATURED_HOME_SLUGS);
    return (featuredRaw as CaseStudy[]).map((s, i) => ({
      ...s,
      sortOrder: i,
      featuredOnHome: homeSet.has(s.slug),
      hidden: false,
    }));
  }
  try {
    await ensureSchema();
    const res = await query<CaseStudyRow>(
      includeHidden
        ? 'SELECT * FROM case_studies ORDER BY sort_order ASC, updated_at DESC'
        : 'SELECT * FROM case_studies WHERE COALESCE(hidden, FALSE) = FALSE ORDER BY sort_order ASC, updated_at DESC'
    );
    return res.rows.map(mapCaseStudyRow);
  } catch (err) {
    console.error('[cms] Failed reading case_studies:', (err as Error).message);
    const homeSet = new Set(DEFAULT_FEATURED_HOME_SLUGS);
    return (featuredRaw as CaseStudy[]).map((s, i) => ({
      ...s,
      sortOrder: i,
      featuredOnHome: homeSet.has(s.slug),
      hidden: false,
    }));
  }
}

export async function getCaseStudyBySlug(
  slug: string,
  options?: { includeHidden?: boolean }
): Promise<CaseStudyRecord | undefined> {
  const includeHidden = Boolean(options?.includeHidden);
  if (!hasDatabase()) {
    return (featuredRaw as CaseStudy[]).find((s) => s.slug === slug);
  }
  try {
    await ensureSchema();
    const res = await query<CaseStudyRow>(
      includeHidden
        ? 'SELECT * FROM case_studies WHERE slug = $1 LIMIT 1'
        : 'SELECT * FROM case_studies WHERE slug = $1 AND COALESCE(hidden, FALSE) = FALSE LIMIT 1',
      [slug]
    );
    return res.rows[0] ? mapCaseStudyRow(res.rows[0]) : undefined;
  } catch {
    return (featuredRaw as CaseStudy[]).find((s) => s.slug === slug);
  }
}

// ─── Archive Items ───────────────────────────────────────────────────────────

interface ArchiveRow {
  id: string;
  sort_order: number;
  title: string;
  client: string;
  category: string;
  year: string;
  source: string;
  status: string;
  summary: string;
  image: string;
  card_alt: string;
  url: string;
  credit: string;
  note: string;
  public_ok: boolean;
  image_ok: boolean;
  gallery?: GalleryItem[];
  custom_sections?: CustomSection[];
  hidden?: boolean;
}

function mapArchiveRow(r: ArchiveRow): ArchiveRecord {
  return {
    id: r.id,
    sortOrder: r.sort_order,
    title: r.title,
    client: r.client,
    category: r.category,
    year: r.year,
    source: r.source,
    status: r.status,
    summary: r.summary,
    image: r.image,
    cardAlt: r.card_alt,
    url: r.url,
    credit: r.credit,
    note: r.note,
    featured: false,
    public_ok: r.public_ok,
    image_ok: r.image_ok,
    gallery: Array.isArray(r.gallery) ? r.gallery : [],
    customSections: Array.isArray(r.custom_sections) ? r.custom_sections : [],
    hidden: Boolean(r.hidden),
  };
}

export async function getArchiveItems(options?: {
  includeHidden?: boolean;
}): Promise<ArchiveRecord[]> {
  const includeHidden = Boolean(options?.includeHidden);
  if (!hasDatabase()) {
    return (inventoryRaw as ArchiveItem[]).map((a, i) => ({ ...a, sortOrder: i, hidden: false }));
  }
  try {
    await ensureSchema();
    const res = await query<ArchiveRow>(
      includeHidden
        ? 'SELECT * FROM archive_items ORDER BY sort_order ASC, updated_at DESC'
        : 'SELECT * FROM archive_items WHERE COALESCE(hidden, FALSE) = FALSE ORDER BY sort_order ASC, updated_at DESC'
    );
    return res.rows.map(mapArchiveRow);
  } catch (err) {
    console.error('[cms] Failed reading archive_items:', (err as Error).message);
    return (inventoryRaw as ArchiveItem[]).map((a, i) => ({ ...a, sortOrder: i, hidden: false }));
  }
}

export async function getArchiveItemById(
  id: string,
  options?: { includeHidden?: boolean }
): Promise<ArchiveRecord | undefined> {
  const includeHidden = Boolean(options?.includeHidden);
  if (!hasDatabase()) {
    return (inventoryRaw as ArchiveItem[]).find((a) => a.id === id);
  }
  try {
    await ensureSchema();
    const res = await query<ArchiveRow>(
      includeHidden
        ? 'SELECT * FROM archive_items WHERE id = $1 LIMIT 1'
        : 'SELECT * FROM archive_items WHERE id = $1 AND COALESCE(hidden, FALSE) = FALSE LIMIT 1',
      [id]
    );
    return res.rows[0] ? mapArchiveRow(res.rows[0]) : undefined;
  } catch {
    return (inventoryRaw as ArchiveItem[]).find((a) => a.id === id);
  }
}

// ─── Contact Inquiries ───────────────────────────────────────────────────────

export async function getContactInquiries(): Promise<ContactInquiry[]> {
  if (!hasDatabase()) return [];
  await ensureSchema();
  const res = await query<{
    id: string;
    name: string;
    email: string;
    company: string;
    opportunity: string;
    message: string;
    status: 'new' | 'read' | 'archived';
    created_at: Date;
  }>('SELECT * FROM contact_inquiries ORDER BY created_at DESC LIMIT 200');
  return res.rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    company: r.company,
    opportunity: r.opportunity,
    message: r.message,
    status: r.status,
    createdAt: new Date(r.created_at).toISOString(),
  }));
}
