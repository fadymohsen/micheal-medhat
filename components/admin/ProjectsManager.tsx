'use client';

import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  Images,
  Layers,
  Loader2,
  Plus,
  Save,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import type { ArchiveRecord, CaseStudyRecord } from '@/lib/cms';
import type { CustomSection, GalleryItem } from '@/lib/types';
import { assetSrc } from '@/lib/data';
import BrandedSelect from './BrandedSelect';
import ImageField from './ImageField';

const SECTORS = [
  'Automotive',
  'Healthcare',
  'FMCG',
  'Consumer',
  'Tourism',
  'Experiential',
  'Branding',
  'Art Direction',
];

const CASE_STATUSES = [
  'CREATIVE PROPOSAL',
  'CREATIVE CONCEPT',
  'EXHIBITION CONCEPT',
  'EXPERIENTIAL PROPOSAL',
  'INTERNAL PROPOSAL',
  'CONFIDENTIAL PROPOSAL',
  'EVENT PROPOSAL',
  'EVENT CONCEPT',
  'CREATIVE DIRECTIONS',
  'PUBLISHED CAMPAIGN',
];

const ARCHIVE_STATUSES = [
  'Externally published',
  'Portfolio archive',
  'Visual archive',
  'Internal review',
];

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
}

// ─── Reusable Multi-Photo Gallery Builder (with Bulk Upload + Reorder) ───────

function GalleryBuilder({
  items,
  folder,
  onChange,
  onToast,
}: {
  items: GalleryItem[];
  folder: string;
  onChange: (next: GalleryItem[]) => void;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const bulkInputRef = useRef<HTMLInputElement>(null);
  const [bulkUploading, setBulkUploading] = useState(false);

  async function handleBulkUpload(files: FileList) {
    if (files.length === 0) return;
    setBulkUploading(true);
    const uploaded: GalleryItem[] = [];
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('folder', folder);
        const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if (res.ok && data.ok) {
          uploaded.push({
            src: data.url,
            caption: 'ORIGINAL PROJECT IMAGE · EXTRACTED VISUAL ASSET',
          });
        }
      }
      if (uploaded.length > 0) {
        onChange([...items, ...uploaded]);
        onToast(`Uploaded ${uploaded.length} photo${uploaded.length > 1 ? 's' : ''} to gallery`);
      } else {
        onToast('Could not upload selected files.', true);
      }
    } finally {
      setBulkUploading(false);
      if (bulkInputRef.current) bulkInputRef.current.value = '';
    }
  }

  function move(idx: number, delta: number) {
    const target = idx + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h3 className="adm-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Images size={16} style={{ color: 'var(--accent)' }} />
            Visual Gallery ({items.length})
          </h3>
          <p className="adm-card-desc">
            Upload one or multiple photos at once, reorder frames, and customize captions.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            ref={bulkInputRef}
            type="file"
            multiple
            accept="image/webp,image/png,image/jpeg,image/gif,image/avif"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files && handleBulkUpload(e.target.files)}
          />
          <button
            type="button"
            className="adm-btn adm-btn-sm"
            disabled={bulkUploading}
            onClick={() => bulkInputRef.current?.click()}
          >
            {bulkUploading ? <Loader2 size={14} /> : <Upload size={14} />}
            {bulkUploading ? 'Uploading…' : 'Upload Multiple Photos'}
          </button>
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-btn-sm"
            onClick={() =>
              onChange([
                ...items,
                { src: '', caption: 'ORIGINAL PROJECT IMAGE · EXTRACTED VISUAL ASSET' },
              ])
            }
          >
            <Plus size={14} />
            Add Empty Frame
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <p style={{ color: 'var(--muted)', fontSize: '0.84rem', margin: 0 }}>
          No gallery frames yet. Click &ldquo;Upload Multiple Photos&rdquo; to add visuals.
        </p>
      ) : (
        items.map((g, idx) => (
          <div key={idx} className="adm-subbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span className="adm-pill accent">Frame #{idx + 1}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  title="Move up"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  disabled={idx === items.length - 1}
                  onClick={() => move(idx, 1)}
                  title="Move down"
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
            <ImageField
              label="Image"
              value={g.src}
              folder={folder}
              onToast={onToast}
              onChange={(url) => {
                const next = [...items];
                next[idx] = { ...next[idx], src: url };
                onChange(next);
              }}
            />
            <div className="adm-field" style={{ marginBottom: 0 }}>
              <label>Caption</label>
              <input
                className="adm-input"
                value={g.caption}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...next[idx], caption: e.target.value };
                  onChange(next);
                }}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ─── Reusable Custom Sections Builder (Text + Bullets + Optional Photo) ──────

function CustomSectionsBuilder({
  sections,
  folder,
  onChange,
  onToast,
}: {
  sections: CustomSection[];
  folder: string;
  onChange: (next: CustomSection[]) => void;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  function move(idx: number, delta: number) {
    const target = idx + delta;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h3 className="adm-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={16} style={{ color: 'var(--accent)' }} />
            Custom Sections ({sections.length})
          </h3>
          <p className="adm-card-desc">
            Add unlimited extra sections (e.g. Results, Event Journey, Storyboard, Credits) with
            text, bullet points, or an accompanying photo.
          </p>
        </div>
        <button
          type="button"
          className="adm-btn adm-btn-sm"
          onClick={() =>
            onChange([
              ...sections,
              {
                id: `sec-${Date.now()}`,
                eyebrow: '',
                heading: 'New Section',
                body: '',
                bullets: [],
                image: '',
                imageCaption: '',
              },
            ])
          }
        >
          <Plus size={14} />
          Add Custom Section
        </button>
      </div>

      {sections.length === 0 ? (
        <p style={{ color: 'var(--muted)', fontSize: '0.84rem', margin: 0 }}>
          No custom sections added yet. Add as many custom content blocks as you need.
        </p>
      ) : (
        sections.map((sec, idx) => (
          <div key={sec.id} className="adm-subbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span className="adm-pill accent">Section #{idx + 1}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost adm-btn-sm"
                  disabled={idx === sections.length - 1}
                  onClick={() => move(idx, 1)}
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() => onChange(sections.filter((_, i) => i !== idx))}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>

            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Section Heading</label>
                <input
                  className="adm-input"
                  value={sec.heading}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...next[idx], heading: e.target.value };
                    onChange(next);
                  }}
                />
              </div>
              <div className="adm-field">
                <label>Eyebrow Label (optional)</label>
                <input
                  className="adm-input"
                  value={sec.eyebrow || ''}
                  placeholder="e.g. CAMPAIGN RESULTS"
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...next[idx], eyebrow: e.target.value };
                    onChange(next);
                  }}
                />
              </div>
            </div>

            <div className="adm-field">
              <label>Body Text</label>
              <textarea
                className="adm-textarea"
                value={sec.body}
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...next[idx], body: e.target.value };
                  onChange(next);
                }}
              />
            </div>

            <div className="adm-field">
              <label>Bullet Points (optional — one per line)</label>
              <textarea
                className="adm-textarea"
                style={{ minHeight: 72 }}
                value={(sec.bullets || []).join('\n')}
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = {
                    ...next[idx],
                    bullets: e.target.value ? e.target.value.split('\n') : [],
                  };
                  onChange(next);
                }}
              />
            </div>

            <ImageField
              label="Section Image (optional)"
              value={sec.image || ''}
              folder={folder}
              onToast={onToast}
              onChange={(url) => {
                const next = [...sections];
                next[idx] = { ...next[idx], image: url };
                onChange(next);
              }}
            />

            {sec.image && (
              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label>Image Caption</label>
                <input
                  className="adm-input"
                  value={sec.imageCaption || ''}
                  onChange={(e) => {
                    const next = [...sections];
                    next[idx] = { ...next[idx], imageCaption: e.target.value };
                    onChange(next);
                  }}
                />
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

// ─── Case Studies Manager ────────────────────────────────────────────────────

export function CaseStudiesManager({
  items,
  onReload,
  onToast,
}: {
  items: CaseStudyRecord[];
  onReload: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [editing, setEditing] = useState<CaseStudyRecord | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const filtered = items.filter((s) => {
    const matchSector = sectorFilter === 'All' || s.sector === sectorFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q || `${s.title} ${s.brand} ${s.sector} ${s.slug}`.toLowerCase().includes(q);
    return matchSector && matchQ;
  });

  function startNew() {
    setIsNew(true);
    setEditing({
      slug: '',
      title: '',
      brand: '',
      sector: 'Automotive',
      year: String(new Date().getFullYear()),
      status: 'CREATIVE PROPOSAL',
      subtitle: '',
      hero: '',
      cardHeroAlt: '',
      caseHero: '',
      caseHeroAlt: '',
      notice: '',
      challenge: '',
      insight: '',
      idea: '',
      execution: [''],
      role: '',
      source: '',
      public: false,
      link: '',
      gallery: [],
      sourceTextHeading: 'Selected creative thinking',
      sourceTexts: [],
      customSections: [],
      featuredOnHome: false,
    });
  }

  async function handleSave() {
    if (!editing) return;
    const slug = editing.slug.trim() || slugify(editing.title);
    if (!slug || !editing.title.trim() || !editing.brand.trim()) {
      onToast('Title, brand, and slug are required.', true);
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...editing,
        slug,
        execution: editing.execution.map((x) => x.trim()).filter(Boolean),
        sourceTexts: (editing.sourceTexts || []).map((x) => x.trim()).filter(Boolean),
        gallery: editing.gallery.filter((g) => g.src.trim()),
        customSections: (editing.customSections || []).map((sec) => ({
          ...sec,
          bullets: (sec.bullets || []).map((b) => b.trim()).filter(Boolean),
        })),
      };
      const url = isNew
        ? '/api/admin/case-studies'
        : `/api/admin/case-studies/${encodeURIComponent(editing.slug)}`;
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        onToast(data.error || 'Could not save case study.', true);
        return;
      }
      onToast(isNew ? 'Case study created!' : 'Case study updated!');
      await onReload();
      setEditing(null);
      setIsNew(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string, title: string) {
    if (!window.confirm(`Delete case study "${title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/case-studies/${encodeURIComponent(slug)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      onToast('Case study deleted.');
      await onReload();
      if (editing?.slug === slug) setEditing(null);
    } else {
      onToast('Failed to delete case study.', true);
    }
  }

  async function toggleHidden(s: CaseStudyRecord) {
    const nextHidden = !s.hidden;
    const res = await fetch(`/api/admin/case-studies/${encodeURIComponent(s.slug)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hidden: nextHidden }),
    });
    if (res.ok) {
      onToast(nextHidden ? `Hidden "${s.title}" from website` : `Restored "${s.title}" to website`);
      await onReload();
    } else {
      onToast('Could not update visibility.', true);
    }
  }

  if (editing) {
    return (
      <div>
        <div className="adm-card-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-btn-sm"
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
          >
            <ArrowLeft size={14} />
            Back to Case Studies
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            {!isNew && (
              <a
                href={`/case-studies/${editing.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="adm-btn adm-btn-ghost adm-btn-sm"
              >
                <ExternalLink size={14} />
                Preview Live
              </a>
            )}
            <button
              type="button"
              className="adm-btn adm-btn-sm"
              disabled={saving}
              onClick={handleSave}
            >
              <Save size={14} />
              {saving ? 'Saving…' : isNew ? 'Create Case Study' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h2 className="adm-card-title">
                {isNew ? 'New Case Study' : `Edit: ${editing.title}`}
              </h2>
              <p className="adm-card-desc">Core metadata, sector classification, and visibility.</p>
            </div>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
              <label className="adm-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featuredOnHome)}
                  onChange={(e) => setEditing({ ...editing, featuredOnHome: e.target.checked })}
                />
                Feature on Home page
              </label>
              <label className="adm-toggle">
                <input
                  type="checkbox"
                  checked={Boolean(editing.hidden)}
                  onChange={(e) => setEditing({ ...editing, hidden: e.target.checked })}
                />
                Hide from public site
              </label>
            </div>
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Project Title</label>
              <input
                className="adm-input"
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing({
                    ...editing,
                    title,
                    slug: isNew ? slugify(title) : editing.slug,
                  });
                }}
              />
            </div>
            <div className="adm-field">
              <label>URL Slug {isNew ? '(auto-generated)' : '(locked)'}</label>
              <input
                className="adm-input"
                value={editing.slug}
                disabled={!isNew}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                placeholder="e.g. nissan-new-campaign"
              />
            </div>
            <div className="adm-field">
              <label>Brand / Client</label>
              <input
                className="adm-input"
                value={editing.brand}
                onChange={(e) => setEditing({ ...editing, brand: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Year</label>
              <input
                className="adm-input"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Sector</label>
              <BrandedSelect
                value={editing.sector}
                onChange={(v) => setEditing({ ...editing, sector: v })}
                options={SECTORS}
                allowCustom
              />
            </div>
            <div className="adm-field">
              <label>Status Badge</label>
              <BrandedSelect
                value={editing.status}
                onChange={(v) => setEditing({ ...editing, status: v })}
                options={CASE_STATUSES}
                allowCustom
              />
            </div>
          </div>

          <div className="adm-field">
            <label>Subtitle / Short Summary</label>
            <input
              className="adm-input"
              value={editing.subtitle}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
            />
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label>External Published Link (optional)</label>
              <input
                className="adm-input"
                value={editing.link}
                onChange={(e) => setEditing({ ...editing, link: e.target.value })}
                placeholder="https://www.adsoftheworld.com/..."
              />
            </div>
            <div className="adm-field" style={{ justifyContent: 'flex-end' }}>
              <label className="adm-toggle" style={{ paddingTop: 22 }}>
                <input
                  type="checkbox"
                  checked={editing.public}
                  onChange={(e) => setEditing({ ...editing, public: e.target.checked })}
                />
                Publicly published campaign
              </label>
            </div>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h3 className="adm-card-title">Hero Images</h3>
              <p className="adm-card-desc">Upload a new photo or pick from your media library.</p>
            </div>
          </div>
          <div className="adm-grid-2">
            <ImageField
              label="Card Thumbnail Image (Work / Home Grid)"
              value={editing.hero}
              folder="case-studies"
              onToast={onToast}
              onChange={(url) =>
                setEditing({
                  ...editing,
                  hero: url,
                  caseHero: editing.caseHero || url,
                })
              }
            />
            <ImageField
              label="Case Study Hero Image (Detail Page)"
              value={editing.caseHero ?? ''}
              folder="case-studies"
              onToast={onToast}
              onChange={(url) => setEditing({ ...editing, caseHero: url })}
            />
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h3 className="adm-card-title">Narrative &amp; Case Copy</h3>
              <p className="adm-card-desc">Leave any section blank to hide it on the live page.</p>
            </div>
          </div>
          <div className="adm-field">
            <label>Notice Banner (top of case study)</label>
            <textarea
              className="adm-textarea"
              value={editing.notice || ''}
              onChange={(e) => setEditing({ ...editing, notice: e.target.value })}
              placeholder="Leave blank to use automatic proposal / published notice"
            />
          </div>
          <div className="adm-field">
            <label>The Challenge</label>
            <textarea
              className="adm-textarea"
              value={editing.challenge}
              onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>The Insight</label>
            <textarea
              className="adm-textarea"
              value={editing.insight}
              onChange={(e) => setEditing({ ...editing, insight: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>The Creative Direction</label>
            <textarea
              className="adm-textarea"
              value={editing.idea}
              onChange={(e) => setEditing({ ...editing, idea: e.target.value })}
            />
          </div>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label>My Role</label>
              <textarea
                className="adm-textarea"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Source &amp; Status</label>
              <textarea
                className="adm-textarea"
                value={editing.source}
                onChange={(e) => setEditing({ ...editing, source: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-field">
            <label>Scope &amp; Outputs (Bullet Points)</label>
            {editing.execution.map((bullet, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input
                  className="adm-input"
                  value={bullet}
                  onChange={(e) => {
                    const next = [...editing.execution];
                    next[idx] = e.target.value;
                    setEditing({ ...editing, execution: next });
                  }}
                />
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      execution: editing.execution.filter((_, i) => i !== idx),
                    })
                  }
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => setEditing({ ...editing, execution: [...editing.execution, ''] })}
            >
              <Plus size={14} />
              Add Scope Bullet
            </button>
          </div>
        </div>

        {/* Custom Sections Builder */}
        <CustomSectionsBuilder
          sections={editing.customSections || []}
          folder="case-studies"
          onToast={onToast}
          onChange={(next) => setEditing({ ...editing, customSections: next })}
        />

        {/* Visual Gallery Builder */}
        <GalleryBuilder
          items={editing.gallery}
          folder="gallery"
          onToast={onToast}
          onChange={(next) => setEditing({ ...editing, gallery: next })}
        />

        {/* Source Texts */}
        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h3 className="adm-card-title">Selected Creative Thinking (Callout Lines)</h3>
              <p className="adm-card-desc">Optional callout cards displayed below the gallery.</p>
            </div>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={() =>
                setEditing({
                  ...editing,
                  sourceTexts: [...(editing.sourceTexts || []), ''],
                })
              }
            >
              <Plus size={14} />
              Add Line
            </button>
          </div>
          <div className="adm-field">
            <label>Section Heading</label>
            <input
              className="adm-input"
              value={editing.sourceTextHeading || ''}
              onChange={(e) => setEditing({ ...editing, sourceTextHeading: e.target.value })}
              placeholder="Selected creative thinking"
            />
          </div>
          {(editing.sourceTexts || []).map((t, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input
                className="adm-input"
                value={t}
                onChange={(e) => {
                  const next = [...(editing.sourceTexts || [])];
                  next[idx] = e.target.value;
                  setEditing({ ...editing, sourceTexts: next });
                }}
              />
              <button
                type="button"
                className="adm-btn adm-btn-danger adm-btn-sm"
                onClick={() =>
                  setEditing({
                    ...editing,
                    sourceTexts: (editing.sourceTexts || []).filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2 className="adm-card-title">Case Studies ({items.length})</h2>
          <p className="adm-card-desc">
            Create, edit, or delete full case studies with custom sections and galleries.
          </p>
        </div>
        <button type="button" className="adm-btn" onClick={startNew}>
          <Plus size={15} />
          New Case Study
        </button>
      </div>

      <div className="adm-grid-2" style={{ marginBottom: 16 }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--muted)',
            }}
          />
          <input
            className="adm-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search case studies…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <BrandedSelect
          value={sectorFilter}
          onChange={setSectorFilter}
          options={['All', ...SECTORS]}
        />
      </div>

      <div className="adm-list">
        {filtered.map((s) => (
          <div
            key={s.slug}
            className="adm-item-row"
            style={s.hidden ? { opacity: 0.62 } : undefined}
          >
            {s.hero ? (
              <img src={assetSrc(s.hero)} alt={s.title} className="adm-item-thumb" />
            ) : (
              <div className="adm-item-thumb" />
            )}
            <div className="adm-item-meta">
              <strong>{s.title}</strong>
              <small>
                {s.brand} · {s.sector} · {s.year} · {s.gallery.length} frames
              </small>
            </div>
            {s.hidden && (
              <span
                className="adm-pill"
                style={{ borderColor: 'rgba(248,113,113,0.45)', color: '#fca5a5' }}
              >
                <EyeOff size={11} /> Hidden
              </span>
            )}
            {s.featuredOnHome && !s.hidden && (
              <span className="adm-pill accent">
                <Star size={11} /> Home
              </span>
            )}
            <span className="adm-pill">{s.status}</span>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              title={s.hidden ? 'Show on website' : 'Hide from website'}
              onClick={() => toggleHidden(s)}
            >
              {s.hidden ? <Eye size={14} /> : <EyeOff size={14} />}
              {s.hidden ? 'Enable' : 'Disable'}
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={() => {
                setIsNew(false);
                setEditing({ ...s, customSections: s.customSections || [] });
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-danger adm-btn-sm"
              onClick={() => handleDelete(s.slug, s.title)}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Portfolio Archive Manager ───────────────────────────────────────────────

export function ArchiveManager({
  items,
  onReload,
  onToast,
}: {
  items: ArchiveRecord[];
  onReload: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [editing, setEditing] = useState<ArchiveRecord | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const filtered = items.filter((a) => {
    const matchCat = catFilter === 'All' || a.category === catFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q || `${a.title} ${a.client} ${a.category} ${a.id}`.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  function startNew() {
    setIsNew(true);
    setEditing({
      id: '',
      title: '',
      client: '',
      category: 'Healthcare',
      year: String(new Date().getFullYear()),
      source: 'Portfolio',
      status: 'Portfolio archive',
      summary: '',
      image: '',
      cardAlt: '',
      url: '',
      credit: '',
      note: '',
      featured: false,
      public_ok: false,
      image_ok: true,
      gallery: [],
      customSections: [],
    });
  }

  async function handleSave() {
    if (!editing) return;
    const id = editing.id.trim() || slugify(editing.title);
    if (!id || !editing.title.trim() || !editing.client.trim()) {
      onToast('Title, client, and ID are required.', true);
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...editing,
        id,
        gallery: (editing.gallery || []).filter((g) => g.src.trim()),
        customSections: (editing.customSections || []).map((sec) => ({
          ...sec,
          bullets: (sec.bullets || []).map((b) => b.trim()).filter(Boolean),
        })),
      };
      const url = isNew
        ? '/api/admin/archive'
        : `/api/admin/archive/${encodeURIComponent(editing.id)}`;
      const res = await fetch(url, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        onToast(data.error || 'Could not save archive entry.', true);
        return;
      }
      onToast(isNew ? 'Archive project created!' : 'Archive project updated!');
      await onReload();
      setEditing(null);
      setIsNew(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete archive item "${title}"?`)) return;
    const res = await fetch(`/api/admin/archive/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      onToast('Archive item deleted.');
      await onReload();
      if (editing?.id === id) setEditing(null);
    } else {
      onToast('Failed to delete archive item.', true);
    }
  }

  async function toggleHidden(a: ArchiveRecord) {
    const nextHidden = !a.hidden;
    const res = await fetch(`/api/admin/archive/${encodeURIComponent(a.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hidden: nextHidden }),
    });
    if (res.ok) {
      onToast(nextHidden ? `Hidden "${a.title}" from website` : `Restored "${a.title}" to website`);
      await onReload();
    } else {
      onToast('Could not update visibility.', true);
    }
  }

  if (editing) {
    return (
      <div>
        <div className="adm-card-head" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-btn-sm"
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
          >
            <ArrowLeft size={14} />
            Back to Archive
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            {!isNew && (
              <a
                href={`/archive/${editing.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="adm-btn adm-btn-ghost adm-btn-sm"
              >
                <ExternalLink size={14} />
                Preview Live
              </a>
            )}
            <button
              type="button"
              className="adm-btn adm-btn-sm"
              disabled={saving}
              onClick={handleSave}
            >
              <Save size={14} />
              {saving ? 'Saving…' : isNew ? 'Create Project' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <h2 className="adm-card-title">
              {isNew ? 'New Archive Project' : `Edit: ${editing.title}`}
            </h2>
            <label className="adm-toggle">
              <input
                type="checkbox"
                checked={Boolean(editing.hidden)}
                onChange={(e) => setEditing({ ...editing, hidden: e.target.checked })}
              />
              Hide from public site
            </label>
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Project Title</label>
              <input
                className="adm-input"
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing({
                    ...editing,
                    title,
                    id: isNew ? slugify(title) : editing.id,
                  });
                }}
              />
            </div>
            <div className="adm-field">
              <label>URL ID {isNew ? '(auto-generated)' : '(locked)'}</label>
              <input
                className="adm-input"
                value={editing.id}
                disabled={!isNew}
                onChange={(e) => setEditing({ ...editing, id: slugify(e.target.value) })}
              />
            </div>
            <div className="adm-field">
              <label>Client / Brand</label>
              <input
                className="adm-input"
                value={editing.client}
                onChange={(e) => setEditing({ ...editing, client: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Year</label>
              <input
                className="adm-input"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Category</label>
              <BrandedSelect
                value={editing.category}
                onChange={(v) => setEditing({ ...editing, category: v })}
                options={SECTORS}
                allowCustom
              />
            </div>
            <div className="adm-field">
              <label>Status</label>
              <BrandedSelect
                value={editing.status}
                onChange={(v) => setEditing({ ...editing, status: v })}
                options={ARCHIVE_STATUSES}
                allowCustom
              />
            </div>
          </div>

          <ImageField
            label="Main Project Image (leave blank for 'source media not available')"
            value={editing.image}
            folder="archive"
            onToast={onToast}
            onChange={(url) => setEditing({ ...editing, image: url })}
          />

          <div className="adm-field">
            <label>Summary</label>
            <textarea
              className="adm-textarea"
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
            />
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Role / Credit</label>
              <input
                className="adm-input"
                value={editing.credit}
                onChange={(e) => setEditing({ ...editing, credit: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Evidence / Source</label>
              <input
                className="adm-input"
                value={editing.source}
                onChange={(e) => setEditing({ ...editing, source: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>External Source URL (optional)</label>
              <input
                className="adm-input"
                value={editing.url}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Footnote / Disclaimer</label>
              <input
                className="adm-input"
                value={editing.note}
                onChange={(e) => setEditing({ ...editing, note: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Custom Sections Builder for Archive */}
        <CustomSectionsBuilder
          sections={editing.customSections || []}
          folder="archive"
          onToast={onToast}
          onChange={(next) => setEditing({ ...editing, customSections: next })}
        />

        {/* Visual Gallery Builder for Archive */}
        <GalleryBuilder
          items={editing.gallery || []}
          folder="archive-gallery"
          onToast={onToast}
          onChange={(next) => setEditing({ ...editing, gallery: next })}
        />
      </div>
    );
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2 className="adm-card-title">Portfolio Archive ({items.length})</h2>
          <p className="adm-card-desc">
            Add new archive projects, custom sections, and visual galleries.
          </p>
        </div>
        <button type="button" className="adm-btn" onClick={startNew}>
          <Plus size={15} />
          New Archive Entry
        </button>
      </div>

      <div className="adm-grid-2" style={{ marginBottom: 16 }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--muted)',
            }}
          />
          <input
            className="adm-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search archive projects…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <BrandedSelect
          value={catFilter}
          onChange={setCatFilter}
          options={['All', ...SECTORS]}
        />
      </div>

      <div className="adm-list">
        {filtered.map((a) => (
          <div
            key={a.id}
            className="adm-item-row"
            style={a.hidden ? { opacity: 0.62 } : undefined}
          >
            {a.image ? (
              <img src={assetSrc(a.image)} alt={a.title} className="adm-item-thumb" />
            ) : (
              <div className="adm-item-thumb" />
            )}
            <div className="adm-item-meta">
              <strong>{a.title}</strong>
              <small>
                {a.client} · {a.category} · {a.year}
                {(a.gallery?.length || 0) > 0 ? ` · ${a.gallery?.length} gallery frames` : ''}
              </small>
            </div>
            {a.hidden && (
              <span
                className="adm-pill"
                style={{ borderColor: 'rgba(248,113,113,0.45)', color: '#fca5a5' }}
              >
                <EyeOff size={11} /> Hidden
              </span>
            )}
            <span className="adm-pill">{a.status}</span>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              title={a.hidden ? 'Show on website' : 'Hide from website'}
              onClick={() => toggleHidden(a)}
            >
              {a.hidden ? <Eye size={14} /> : <EyeOff size={14} />}
              {a.hidden ? 'Enable' : 'Disable'}
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={() => {
                setIsNew(false);
                setEditing({
                  ...a,
                  gallery: a.gallery || [],
                  customSections: a.customSections || [],
                });
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-danger adm-btn-sm"
              onClick={() => handleDelete(a.id, a.title)}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
