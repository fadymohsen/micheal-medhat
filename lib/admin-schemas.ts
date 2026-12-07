import { z } from 'zod';

export const GalleryItemSchema = z.object({
  src: z.string().max(1000),
  caption: z.string().max(500).default(''),
  alt: z.string().max(500).optional(),
  lightboxAlt: z.string().max(500).optional(),
});

export const CustomSectionSchema = z.object({
  id: z.string().max(100),
  eyebrow: z.string().max(150).optional().default(''),
  heading: z.string().max(250).default(''),
  body: z.string().max(6000).default(''),
  bullets: z.array(z.string().max(1000)).max(30).optional().default([]),
  image: z.string().max(1000).optional().default(''),
  imageCaption: z.string().max(500).optional().default(''),
});

export const CaseStudyInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers, and hyphens')
    .min(2)
    .max(120),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  title: z.string().trim().min(1, 'Title is required').max(250),
  brand: z.string().trim().min(1, 'Brand is required').max(200),
  sector: z.string().trim().min(1, 'Sector is required').max(100),
  year: z.string().trim().min(1, 'Year is required').max(40),
  status: z.string().trim().min(1, 'Status is required').max(100),
  subtitle: z.string().max(500).default(''),
  hero: z.string().max(1000).default(''),
  cardHeroAlt: z.string().max(500).default(''),
  caseHero: z.string().max(1000).default(''),
  caseHeroAlt: z.string().max(500).default(''),
  notice: z.string().max(1000).default(''),
  challenge: z.string().max(5000).default(''),
  insight: z.string().max(5000).default(''),
  idea: z.string().max(5000).default(''),
  execution: z.array(z.string().max(1000)).max(50).default([]),
  role: z.string().max(1000).default(''),
  source: z.string().max(1000).default(''),
  public: z.boolean().default(false),
  link: z.string().max(1000).default(''),
  gallery: z.array(GalleryItemSchema).max(60).default([]),
  sourceTextHeading: z.string().max(250).default(''),
  sourceTexts: z.array(z.string().max(1000)).max(30).default([]),
  customSections: z.array(CustomSectionSchema).max(30).default([]),
  featuredOnHome: z.boolean().default(false),
  hidden: z.boolean().default(false),
});

export const ArchiveInputSchema = z.object({
  id: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'ID must be lowercase letters, numbers, and hyphens')
    .min(2)
    .max(120),
  sortOrder: z.number().int().min(0).max(9999).optional(),
  title: z.string().trim().min(1, 'Title is required').max(250),
  client: z.string().trim().min(1, 'Client is required').max(200),
  category: z.string().trim().min(1, 'Category is required').max(100),
  year: z.string().trim().min(1, 'Year is required').max(40),
  source: z.string().max(250).default(''),
  status: z.string().max(120).default('Portfolio archive'),
  summary: z.string().max(2000).default(''),
  image: z.string().max(1000).default(''),
  cardAlt: z.string().max(500).default(''),
  url: z.string().max(1000).default(''),
  credit: z.string().max(1000).default(''),
  note: z.string().max(1000).default(''),
  public_ok: z.boolean().default(false),
  image_ok: z.boolean().default(true),
  gallery: z.array(GalleryItemSchema).max(60).default([]),
  customSections: z.array(CustomSectionSchema).max(30).default([]),
  hidden: z.boolean().default(false),
});
