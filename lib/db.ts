import { Pool, type QueryResult, type QueryResultRow } from 'pg';
import featuredRaw from '../data/featured-case-studies.json';
import inventoryRaw from '../data/full-project-inventory.json';
import brandsRaw from '../data/brands.json';
import careerRaw from '../data/career-experience.json';
import type { CaseStudy, ArchiveItem, BrandGroup, CareerRole } from './types';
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
} from './site-defaults';

const globalForPg = globalThis as unknown as {
  __mmPgPool?: Pool;
  __mmSchemaReady?: Promise<void>;
};

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

export function getPool(): Pool {
  if (!globalForPg.__mmPgPool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not configured.');
    }
    globalForPg.__mmPgPool = new Pool({
      connectionString,
      max: 8,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
      ssl: connectionString.includes('sslmode=disable')
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return globalForPg.__mmPgPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  const pool = getPool();
  return pool.query<T>(text, params);
}

async function initSchemaAndSeed(): Promise<void> {
  if (!hasDatabase()) return;

  const pool = getPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      ip TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_admin_sessions_user_id ON admin_sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires_at ON admin_sessions(expires_at);

    CREATE TABLE IF NOT EXISTS site_sections (
      key TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS case_studies (
      slug TEXT PRIMARY KEY,
      sort_order INT NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      brand TEXT NOT NULL,
      sector TEXT NOT NULL,
      year TEXT NOT NULL,
      status TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      hero TEXT NOT NULL DEFAULT '',
      card_hero_alt TEXT NOT NULL DEFAULT '',
      case_hero TEXT NOT NULL DEFAULT '',
      case_hero_alt TEXT NOT NULL DEFAULT '',
      notice TEXT NOT NULL DEFAULT '',
      challenge TEXT NOT NULL DEFAULT '',
      insight TEXT NOT NULL DEFAULT '',
      idea TEXT NOT NULL DEFAULT '',
      execution JSONB NOT NULL DEFAULT '[]'::jsonb,
      role TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '',
      is_public BOOLEAN NOT NULL DEFAULT FALSE,
      link TEXT NOT NULL DEFAULT '',
      gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
      source_text_heading TEXT NOT NULL DEFAULT '',
      source_texts JSONB NOT NULL DEFAULT '[]'::jsonb,
      featured_on_home BOOLEAN NOT NULL DEFAULT FALSE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS archive_items (
      id TEXT PRIMARY KEY,
      sort_order INT NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      client TEXT NOT NULL,
      category TEXT NOT NULL,
      year TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      card_alt TEXT NOT NULL DEFAULT '',
      url TEXT NOT NULL DEFAULT '',
      credit TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL DEFAULT '',
      public_ok BOOLEAN NOT NULL DEFAULT FALSE,
      image_ok BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      opportunity TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE case_studies ADD COLUMN IF NOT EXISTS custom_sections JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE case_studies ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE archive_items ADD COLUMN IF NOT EXISTS gallery JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE archive_items ADD COLUMN IF NOT EXISTS custom_sections JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE archive_items ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE;
  `);

  // Idempotent seed for site_sections
  const defaultSections: Record<string, unknown> = {
    global: DEFAULT_GLOBAL,
    home: DEFAULT_HOME,
    work: DEFAULT_WORK,
    about: DEFAULT_ABOUT,
    experience: DEFAULT_EXPERIENCE,
    expertise: DEFAULT_EXPERTISE,
    insights: DEFAULT_INSIGHTS,
    contact: DEFAULT_CONTACT,
    privacy: DEFAULT_PRIVACY,
    brands: buildDefaultBrands(brandsRaw as BrandGroup[]),
    career_roles: careerRaw as CareerRole[],
  };

  for (const [key, data] of Object.entries(defaultSections)) {
    await pool.query(
      `INSERT INTO site_sections (key, data)
       VALUES ($1, $2::jsonb)
       ON CONFLICT (key) DO NOTHING`,
      [key, JSON.stringify(data)]
    );
  }

  // Idempotent seed for case_studies (only if table is completely empty)
  const csCount = await pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM case_studies');
  if (Number(csCount.rows[0]?.count ?? 0) === 0) {
    const studies = featuredRaw as CaseStudy[];
    const homeSet = new Set(DEFAULT_FEATURED_HOME_SLUGS);
    for (let i = 0; i < studies.length; i++) {
      const s = studies[i];
      await pool.query(
        `INSERT INTO case_studies (
          slug, sort_order, title, brand, sector, year, status, subtitle,
          hero, card_hero_alt, case_hero, case_hero_alt, notice,
          challenge, insight, idea, execution, role, source,
          is_public, link, gallery, source_text_heading, source_texts, featured_on_home
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8,
          $9, $10, $11, $12, $13,
          $14, $15, $16, $17::jsonb, $18, $19,
          $20, $21, $22::jsonb, $23, $24::jsonb, $25
        ) ON CONFLICT (slug) DO NOTHING`,
        [
          s.slug,
          i,
          s.title,
          s.brand,
          s.sector,
          s.year,
          s.status,
          s.subtitle || '',
          s.hero || '',
          s.cardHeroAlt || '',
          s.caseHero !== undefined ? s.caseHero : s.hero || '',
          s.caseHeroAlt || '',
          s.notice || '',
          s.challenge || '',
          s.insight || '',
          s.idea || '',
          JSON.stringify(s.execution || []),
          s.role || '',
          s.source || '',
          Boolean(s.public),
          s.link || '',
          JSON.stringify(s.gallery || []),
          s.sourceTextHeading || '',
          JSON.stringify(s.sourceTexts || []),
          homeSet.has(s.slug),
        ]
      );
    }
  }

  // Idempotent seed for archive_items (only if table is completely empty)
  const archCount = await pool.query<{ count: string }>('SELECT COUNT(*)::text AS count FROM archive_items');
  if (Number(archCount.rows[0]?.count ?? 0) === 0) {
    const items = inventoryRaw as ArchiveItem[];
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      await pool.query(
        `INSERT INTO archive_items (
          id, sort_order, title, client, category, year, source, status,
          summary, image, card_alt, url, credit, note, public_ok, image_ok
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8,
          $9, $10, $11, $12, $13, $14, $15, $16
        ) ON CONFLICT (id) DO NOTHING`,
        [
          a.id,
          i,
          a.title,
          a.client,
          a.category,
          a.year,
          a.source || '',
          a.status || '',
          a.summary || '',
          a.image || '',
          a.cardAlt || '',
          a.url || '',
          a.credit || '',
          a.note || '',
          Boolean(a.public_ok),
          Boolean(a.image_ok),
        ]
      );
    }
  }
}

export async function ensureSchema(): Promise<void> {
  if (!hasDatabase()) return;
  if (!globalForPg.__mmSchemaReady) {
    globalForPg.__mmSchemaReady = initSchemaAndSeed().catch((err) => {
      globalForPg.__mmSchemaReady = undefined;
      throw err;
    });
  }
  await globalForPg.__mmSchemaReady;
}
