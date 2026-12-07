// ─── Case Studies ────────────────────────────────────────────────────────────

export interface GalleryItem {
  src: string;
  caption: string;
  alt?: string;
  lightboxAlt?: string;
}

export interface CustomSection {
  id: string;
  eyebrow?: string;
  heading: string;
  body: string;
  bullets?: string[];
  image?: string;
  imageCaption?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  brand: string;
  sector: string;
  year: string;
  status: string;
  hero: string;
  cardHeroAlt?: string;
  caseHero?: string;
  caseHeroAlt?: string;
  notice?: string;
  gallery: GalleryItem[];
  challenge: string;
  insight: string;
  idea: string;
  execution: string[];
  role: string;
  source: string;
  subtitle: string;
  public: boolean;
  link: string;
  sourceTextHeading?: string;
  sourceTexts?: string[];
  customSections?: CustomSection[];
  hidden?: boolean;
}

// ─── Archive / Full Inventory ─────────────────────────────────────────────────

export interface ArchiveItem {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  source: string;
  status: string;
  summary: string;
  image: string;
  cardAlt?: string;
  url: string;
  page?: number | null;
  credit: string;
  note: string;
  featured: boolean;
  public_ok: boolean;
  image_ok: boolean;
  gallery?: GalleryItem[];
  customSections?: CustomSection[];
  hidden?: boolean;
}

// ─── Brands ──────────────────────────────────────────────────────────────────

// brands.json is [[groupName, [[brandName, domain], ...]]]
export type BrandEntry = [string, string];        // [name, domain]
export type BrandGroup = [string, BrandEntry[]];  // [groupName, brands]

// ─── Career Experience ────────────────────────────────────────────────────────

export interface CareerRole {
  id: string;
  period: string;
  company: string;
  title: string;
  location: string;
  sort: number;
  current: boolean;
  intro: string;
  bullets: string[];
  lens: string;
  links: [string, string][];  // [[label, href]]
}
