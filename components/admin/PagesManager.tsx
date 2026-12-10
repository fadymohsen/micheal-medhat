'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from 'lucide-react';
import type {
  AboutContent,
  BrandsPageContent,
  ContactPageContent,
  ExperiencePageContent,
  ExpertisePageContent,
  GlobalContent,
  HomeContent,
  InsightsPageContent,
  PrivacyPageContent,
  WorkPageContent,
} from '@/lib/site-defaults';
import type { CareerRole } from '@/lib/types';
import ImageField from './ImageField';

// ─── Reusable Section Loader/Saver Hook ──────────────────────────────────────

function useSectionState<T>(
  sectionKey: string,
  onToast: (msg: string, isError?: boolean) => void
) {
  const [data, setData] = useState<T | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/sections/${sectionKey}`)
      .then((r) => r.json())
      .then((j) => {
        if (active && j.ok) setData(j.data);
      });
    return () => {
      active = false;
    };
  }, [sectionKey]);

  async function save(override?: T) {
    const payload = override ?? data;
    if (!payload) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/sections/${sectionKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: payload }),
      });
      const j = await res.json();
      if (!res.ok || !j.ok) {
        onToast(j.error || 'Failed to save changes', true);
      } else {
        onToast('Saved & published live!');
      }
    } finally {
      setSaving(false);
    }
  }

  return { data, setData, saving, save };
}

function SaveBar({
  title,
  desc,
  saving,
  onSave,
}: {
  title: string;
  desc: string;
  saving: boolean;
  onSave: () => void;
}) {
  return (
    <div className="adm-card-head">
      <div>
        <h2 className="adm-card-title">{title}</h2>
        <p className="adm-card-desc">{desc}</p>
      </div>
      <button type="button" className="adm-btn adm-btn-sm" disabled={saving} onClick={onSave}>
        <Save size={14} />
        {saving ? 'Saving…' : 'Save & Publish'}
      </button>
    </div>
  );
}

// ─── Global & Branding Editor ────────────────────────────────────────────────

export function GlobalEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const { data, setData, saving, save } = useSectionState<GlobalContent>('global', onToast);
  if (!data) return <div className="adm-card">Loading global settings…</div>;

  return (
    <div className="adm-card">
      <SaveBar
        title="Global Settings & Branding"
        desc="Controls the top alert banner, header brandmark, social links, email, and footer."
        saving={saving}
        onSave={() => save()}
      />
      <div className="adm-field">
        <label className="adm-toggle">
          <input
            type="checkbox"
            checked={data.siteAlertEnabled}
            onChange={(e) => setData({ ...data, siteAlertEnabled: e.target.checked })}
          />
          Show top alert bar across public pages
        </label>
      </div>
      <div className="adm-field">
        <label>Top Alert Banner Text</label>
        <input
          className="adm-input"
          value={data.siteAlertText}
          onChange={(e) => setData({ ...data, siteAlertText: e.target.value })}
        />
      </div>
      <div className="adm-grid-2">
        <div className="adm-field">
          <label>Brandmark Part 1</label>
          <input
            className="adm-input"
            value={data.brandFirst}
            onChange={(e) => setData({ ...data, brandFirst: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Brandmark Part 2</label>
          <input
            className="adm-input"
            value={data.brandSecond}
            onChange={(e) => setData({ ...data, brandSecond: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Contact Email</label>
          <input
            className="adm-input"
            value={data.contactEmail}
            onChange={(e) => setData({ ...data, contactEmail: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Footer Tagline</label>
          <input
            className="adm-input"
            value={data.footerTagline}
            onChange={(e) => setData({ ...data, footerTagline: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>LinkedIn URL</label>
          <input
            className="adm-input"
            value={data.linkedinUrl}
            onChange={(e) => setData({ ...data, linkedinUrl: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Behance URL</label>
          <input
            className="adm-input"
            value={data.behanceUrl}
            onChange={(e) => setData({ ...data, behanceUrl: e.target.value })}
          />
        </div>
      </div>
      <div className="adm-field">
        <label>Ads of the World URL</label>
        <input
          className="adm-input"
          value={data.adsOfTheWorldUrl}
          onChange={(e) => setData({ ...data, adsOfTheWorldUrl: e.target.value })}
        />
      </div>
      <div className="adm-field">
        <label>Footer Copyright / Legal Note</label>
        <textarea
          className="adm-textarea"
          value={data.footerCopyright}
          onChange={(e) => setData({ ...data, footerCopyright: e.target.value })}
        />
      </div>
      <ImageField
        label="OpenGraph / Social Share Image (shown when sharing links on WhatsApp, LinkedIn, etc.)"
        value={data.ogImage}
        onChange={(url) => setData({ ...data, ogImage: url })}
        folder="og"
        onToast={onToast}
      />
    </div>
  );
}

// ─── Home Page Editor ────────────────────────────────────────────────────────

export function HomeEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const { data, setData, saving, save } = useSectionState<HomeContent>('home', onToast);
  if (!data) return <div className="adm-card">Loading Home page…</div>;

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="Home Page — Hero & Portrait"
          desc="Edit the headline, intro, portrait photo, and hero footer bar."
          saving={saving}
          onSave={() => save()}
        />
        <div className="adm-field">
          <label>Hero Eyebrow</label>
          <input
            className="adm-input"
            value={data.heroEyebrow}
            onChange={(e) => setData({ ...data, heroEyebrow: e.target.value })}
          />
        </div>
        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Headline Line 1</label>
            <input
              className="adm-input"
              value={data.heroLine1}
              onChange={(e) => setData({ ...data, heroLine1: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Headline Line 2 (Outline)</label>
            <input
              className="adm-input"
              value={data.heroLine2}
              onChange={(e) => setData({ ...data, heroLine2: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Headline Line 3 (Accent)</label>
            <input
              className="adm-input"
              value={data.heroLine3}
              onChange={(e) => setData({ ...data, heroLine3: e.target.value })}
            />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead Paragraph</label>
          <textarea
            className="adm-textarea"
            value={data.heroLead}
            onChange={(e) => setData({ ...data, heroLead: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Support Line</label>
          <input
            className="adm-input"
            value={data.heroSupportLine}
            onChange={(e) => setData({ ...data, heroSupportLine: e.target.value })}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Primary CTA Label</label>
            <input
              className="adm-input"
              value={data.heroPrimaryCtaLabel}
              onChange={(e) => setData({ ...data, heroPrimaryCtaLabel: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Secondary CTA Label</label>
            <input
              className="adm-input"
              value={data.heroSecondaryCtaLabel}
              onChange={(e) => setData({ ...data, heroSecondaryCtaLabel: e.target.value })}
            />
          </div>
        </div>
        <ImageField
          label="Hero Portrait Photo"
          value={data.heroPortraitSrc}
          folder="home"
          onToast={onToast}
          onChange={(url) => setData({ ...data, heroPortraitSrc: url })}
        />
        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Portrait Caption</label>
            <input
              className="adm-input"
              value={data.heroPortraitCaption}
              onChange={(e) => setData({ ...data, heroPortraitCaption: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Hero Footer Left</label>
            <input
              className="adm-input"
              value={data.heroFooterLeft}
              onChange={(e) => setData({ ...data, heroFooterLeft: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Hero Footer Right</label>
            <input
              className="adm-input"
              value={data.heroFooterRight}
              onChange={(e) => setData({ ...data, heroFooterRight: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="adm-card">
        <div className="adm-card-head">
          <h3 className="adm-card-title">Key Stats Strip</h3>
          <button type="button" className="adm-btn adm-btn-sm" disabled={saving} onClick={() => save()}>
            <Save size={14} /> Save
          </button>
        </div>
        <div className="adm-grid-2">
          {data.stats.map((st, idx) => (
            <div key={idx} className="adm-subbox">
              <div className="adm-grid-2">
                <div className="adm-field" style={{ marginBottom: 0 }}>
                  <label>Number</label>
                  <input
                    className="adm-input"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...data.stats];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setData({ ...data, stats: next });
                    }}
                  />
                </div>
                <div className="adm-field" style={{ marginBottom: 0 }}>
                  <label>Label</label>
                  <input
                    className="adm-input"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...data.stats];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setData({ ...data, stats: next });
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Preview & Behind the Work */}
      <div className="adm-card">
        <div className="adm-card-head">
          <h3 className="adm-card-title">Career Preview &amp; Craft Sections</h3>
          <button type="button" className="adm-btn adm-btn-sm" disabled={saving} onClick={() => save()}>
            <Save size={14} /> Save
          </button>
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Career Heading Line 1</label>
            <input
              className="adm-input"
              value={data.careerTitleLine1}
              onChange={(e) => setData({ ...data, careerTitleLine1: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Career Heading Accent</label>
            <input
              className="adm-input"
              value={data.careerTitleAccent}
              onChange={(e) => setData({ ...data, careerTitleAccent: e.target.value })}
            />
          </div>
        </div>
        <div className="adm-field">
          <label>Career Intro</label>
          <textarea
            className="adm-textarea"
            value={data.careerIntro}
            onChange={(e) => setData({ ...data, careerIntro: e.target.value })}
          />
        </div>
        <div className="adm-field">
          <label>Career Statement Copy</label>
          <textarea
            className="adm-textarea"
            value={data.careerCopyLarge}
            onChange={(e) => setData({ ...data, careerCopyLarge: e.target.value })}
          />
        </div>
        <div className="adm-grid-2">
          <ImageField
            label="Career Stage Photo"
            value={data.careerPhotoSrc}
            folder="home"
            onToast={onToast}
            onChange={(url) => setData({ ...data, careerPhotoSrc: url })}
          />
          <ImageField
            label="Behind The Work Photo"
            value={data.craftPhotoSrc}
            folder="home"
            onToast={onToast}
            onChange={(url) => setData({ ...data, craftPhotoSrc: url })}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Behind The Work Title</label>
            <input
              className="adm-input"
              value={data.craftTitleLine1}
              onChange={(e) => setData({ ...data, craftTitleLine1: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>Behind The Work Accent</label>
            <input
              className="adm-input"
              value={data.craftTitleAccent}
              onChange={(e) => setData({ ...data, craftTitleAccent: e.target.value })}
            />
          </div>
        </div>
        <div className="adm-field">
          <label>Behind The Work Lead</label>
          <textarea
            className="adm-textarea"
            value={data.craftLead}
            onChange={(e) => setData({ ...data, craftLead: e.target.value })}
          />
        </div>
      </div>

      {/* Process, Testimonial, End CTA */}
      <div className="adm-card">
        <div className="adm-card-head">
          <h3 className="adm-card-title">How I Work, Testimonial &amp; Closing CTA</h3>
          <button type="button" className="adm-btn adm-btn-sm" disabled={saving} onClick={() => save()}>
            <Save size={14} /> Save
          </button>
        </div>
        <div className="adm-grid-2">
          {data.processSteps.map((st, idx) => (
            <div key={idx} className="adm-subbox">
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Step #</label>
                  <input
                    className="adm-input"
                    value={st.num}
                    onChange={(e) => {
                      const next = [...data.processSteps];
                      next[idx] = { ...next[idx], num: e.target.value };
                      setData({ ...data, processSteps: next });
                    }}
                  />
                </div>
                <div className="adm-field">
                  <label>Title</label>
                  <input
                    className="adm-input"
                    value={st.title}
                    onChange={(e) => {
                      const next = [...data.processSteps];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setData({ ...data, processSteps: next });
                    }}
                  />
                </div>
              </div>
              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label>Description</label>
                <input
                  className="adm-input"
                  value={st.body}
                  onChange={(e) => {
                    const next = [...data.processSteps];
                    next[idx] = { ...next[idx], body: e.target.value };
                    setData({ ...data, processSteps: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="adm-field">
          <label>LinkedIn Recommendation Quote</label>
          <textarea
            className="adm-textarea"
            value={data.testimonialQuote}
            onChange={(e) => setData({ ...data, testimonialQuote: e.target.value })}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Testimonial Author</label>
            <input
              className="adm-input"
              value={data.testimonialAuthor}
              onChange={(e) => setData({ ...data, testimonialAuthor: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>End CTA Title</label>
            <input
              className="adm-input"
              value={data.endCtaTitleLine1}
              onChange={(e) => setData({ ...data, endCtaTitleLine1: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>End CTA Accent</label>
            <input
              className="adm-input"
              value={data.endCtaTitleAccent}
              onChange={(e) => setData({ ...data, endCtaTitleAccent: e.target.value })}
            />
          </div>
          <div className="adm-field">
            <label>End CTA Subtitle</label>
            <input
              className="adm-input"
              value={data.endCtaLead}
              onChange={(e) => setData({ ...data, endCtaLead: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Work Page Copy Editor ───────────────────────────────────────────────────

export function WorkPageEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const { data, setData, saving, save } = useSectionState<WorkPageContent>('work', onToast);
  if (!data) return <div className="adm-card">Loading Work page settings…</div>;

  return (
    <div className="adm-card">
      <SaveBar
        title="Work Page Headings & Copy"
        desc="Edit the hero and section headers on /work. Individual projects are managed under Case Studies and Archive."
        saving={saving}
        onSave={() => save()}
      />
      <div className="adm-grid-3">
        <div className="adm-field">
          <label>Eyebrow</label>
          <input className="adm-input" value={data.eyebrow} onChange={(e) => setData({ ...data, eyebrow: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Title Line 1</label>
          <input className="adm-input" value={data.titleLine1} onChange={(e) => setData({ ...data, titleLine1: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Title Accent</label>
          <input className="adm-input" value={data.titleAccent} onChange={(e) => setData({ ...data, titleAccent: e.target.value })} />
        </div>
      </div>
      <div className="adm-field">
        <label>Hero Lead</label>
        <textarea className="adm-textarea" value={data.lead} onChange={(e) => setData({ ...data, lead: e.target.value })} />
      </div>
      <div className="adm-grid-2">
        <div className="adm-field">
          <label>Featured Section Title</label>
          <input className="adm-input" value={data.featuredTitle} onChange={(e) => setData({ ...data, featuredTitle: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Archive Section Title Accent</label>
          <input className="adm-input" value={data.archiveTitleAccent} onChange={(e) => setData({ ...data, archiveTitleAccent: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Featured Intro</label>
          <textarea className="adm-textarea" value={data.featuredIntro} onChange={(e) => setData({ ...data, featuredIntro: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Archive Intro</label>
          <textarea className="adm-textarea" value={data.archiveIntro} onChange={(e) => setData({ ...data, archiveIntro: e.target.value })} />
        </div>
      </div>
    </div>
  );
}

// ─── Brands Manager ──────────────────────────────────────────────────────────

export function BrandsEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const { data, setData, saving, save } = useSectionState<BrandsPageContent>('brands', onToast);
  if (!data) return <div className="adm-card">Loading Brands…</div>;

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="Brands & Markets"
          desc="Add/remove brand groups, upload custom brand logos to Vercel Blob, and choose which brands appear on the Home page."
          saving={saving}
          onSave={() => save()}
        />
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Hero Title</label>
            <input className="adm-input" value={data.heroTitleLine1} onChange={(e) => setData({ ...data, heroTitleLine1: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Hero Accent</label>
            <input className="adm-input" value={data.heroTitleAccent} onChange={(e) => setData({ ...data, heroTitleAccent: e.target.value })} />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead</label>
          <input className="adm-input" value={data.heroLead} onChange={(e) => setData({ ...data, heroLead: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Bottom Caption</label>
          <textarea className="adm-textarea" value={data.caption} onChange={(e) => setData({ ...data, caption: e.target.value })} />
        </div>
      </div>

      {data.groups.map((grp, gIdx) => (
        <div key={gIdx} className="adm-card">
          <div className="adm-card-head">
            <div style={{ flex: 1, display: 'flex', gap: 10, alignItems: 'center' }}>
              <input
                className="adm-input"
                style={{ maxWidth: 320, fontWeight: 700 }}
                value={grp.groupName}
                onChange={(e) => {
                  const next = [...data.groups];
                  next[gIdx] = { ...next[gIdx], groupName: e.target.value };
                  setData({ ...data, groups: next });
                }}
              />
              <span className="adm-pill">{grp.brands.length} brands</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="adm-btn adm-btn-ghost adm-btn-sm"
                onClick={() => {
                  const next = [...data.groups];
                  next[gIdx] = {
                    ...next[gIdx],
                    brands: [
                      ...next[gIdx].brands,
                      { name: 'New Brand', domain: '', logoUrl: '', wide: false, showOnHome: true },
                    ],
                  };
                  setData({ ...data, groups: next });
                }}
              >
                <Plus size={14} /> Add Brand
              </button>
              <button
                type="button"
                className="adm-btn adm-btn-danger adm-btn-sm"
                onClick={() =>
                  setData({ ...data, groups: data.groups.filter((_, i) => i !== gIdx) })
                }
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {grp.brands.map((b, bIdx) => (
            <div key={bIdx} className="adm-subbox">
              <div className="adm-grid-3">
                <div className="adm-field">
                  <label>Brand Name</label>
                  <input
                    className="adm-input"
                    value={b.name}
                    onChange={(e) => {
                      const next = [...data.groups];
                      const bs = [...next[gIdx].brands];
                      bs[bIdx] = { ...bs[bIdx], name: e.target.value };
                      next[gIdx] = { ...next[gIdx], brands: bs };
                      setData({ ...data, groups: next });
                    }}
                  />
                </div>
                <div className="adm-field">
                  <label>Domain (for auto favicon)</label>
                  <input
                    className="adm-input"
                    value={b.domain}
                    placeholder="company.com"
                    onChange={(e) => {
                      const next = [...data.groups];
                      const bs = [...next[gIdx].brands];
                      bs[bIdx] = { ...bs[bIdx], domain: e.target.value };
                      next[gIdx] = { ...next[gIdx], brands: bs };
                      setData({ ...data, groups: next });
                    }}
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 18 }}>
                  <label className="adm-toggle">
                    <input
                      type="checkbox"
                      checked={b.showOnHome !== false}
                      onChange={(e) => {
                        const next = [...data.groups];
                        const bs = [...next[gIdx].brands];
                        bs[bIdx] = { ...bs[bIdx], showOnHome: e.target.checked };
                        next[gIdx] = { ...next[gIdx], brands: bs };
                        setData({ ...data, groups: next });
                      }}
                    />
                    Home
                  </label>
                  <label className="adm-toggle">
                    <input
                      type="checkbox"
                      checked={Boolean(b.wide)}
                      onChange={(e) => {
                        const next = [...data.groups];
                        const bs = [...next[gIdx].brands];
                        bs[bIdx] = { ...bs[bIdx], wide: e.target.checked };
                        next[gIdx] = { ...next[gIdx], brands: bs };
                        setData({ ...data, groups: next });
                      }}
                    />
                    Wide
                  </label>
                  <button
                    type="button"
                    className="adm-btn adm-btn-danger adm-btn-sm"
                    style={{ marginLeft: 'auto' }}
                    onClick={() => {
                      const next = [...data.groups];
                      next[gIdx] = {
                        ...next[gIdx],
                        brands: next[gIdx].brands.filter((_, i) => i !== bIdx),
                      };
                      setData({ ...data, groups: next });
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <ImageField
                label="Custom Logo Image (optional — overrides domain favicon)"
                value={b.logoUrl || ''}
                folder="brands"
                onToast={onToast}
                onChange={(url) => {
                  const next = [...data.groups];
                  const bs = [...next[gIdx].brands];
                  bs[bIdx] = { ...bs[bIdx], logoUrl: url };
                  next[gIdx] = { ...next[gIdx], brands: bs };
                  setData({ ...data, groups: next });
                }}
              />
            </div>
          ))}
        </div>
      ))}

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          type="button"
          className="adm-btn adm-btn-ghost"
          onClick={() =>
            setData({
              ...data,
              groups: [...data.groups, { groupName: 'New Industry Group', brands: [] }],
            })
          }
        >
          <Plus size={15} /> Add Brand Group
        </button>
        <button type="button" className="adm-btn" disabled={saving} onClick={() => save()}>
          <Save size={15} /> {saving ? 'Saving…' : 'Save All Brands'}
        </button>
      </div>
    </div>
  );
}

// ─── Experience & Career Roles Editor ────────────────────────────────────────

export function ExperienceEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const page = useSectionState<ExperiencePageContent>('experience', onToast);
  const roles = useSectionState<CareerRole[]>('career_roles', onToast);

  if (!page.data || !roles.data) return <div className="adm-card">Loading Experience…</div>;

  function moveRole(index: number, delta: number) {
    if (!roles.data) return;
    const target = index + delta;
    if (target < 0 || target >= roles.data.length) return;
    const next = [...roles.data];
    [next[index], next[target]] = [next[target], next[index]];
    roles.setData(next);
  }

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="Experience Page Copy & Leadership Photo"
          desc="Edit hero, snapshot intro, and leadership-in-action photo."
          saving={page.saving}
          onSave={() => page.save()}
        />
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Hero Line 1</label>
            <input className="adm-input" value={page.data.heroTitleLine1} onChange={(e) => page.setData({ ...page.data!, heroTitleLine1: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Hero Accent</label>
            <input className="adm-input" value={page.data.heroTitleAccent} onChange={(e) => page.setData({ ...page.data!, heroTitleAccent: e.target.value })} />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead</label>
          <textarea className="adm-textarea" value={page.data.heroLead} onChange={(e) => page.setData({ ...page.data!, heroLead: e.target.value })} />
        </div>
        <ImageField
          label="Leadership In Action Photo"
          value={page.data.actionPhotoSrc}
          folder="experience"
          onToast={onToast}
          onChange={(url) => page.setData({ ...page.data!, actionPhotoSrc: url })}
        />
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h3 className="adm-card-title">Career Timeline Roles ({roles.data.length})</h3>
            <p className="adm-card-desc">Add, reorder, edit, or delete career chapters.</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={() =>
                roles.setData([
                  {
                    id: `role-${Date.now()}`,
                    period: '2026 — PRESENT',
                    company: 'New Company',
                    title: 'Executive Creative Director',
                    location: 'GCC',
                    sort: 2026,
                    current: true,
                    intro: '',
                    bullets: [''],
                    lens: '',
                    links: [],
                  },
                  ...roles.data!,
                ])
              }
            >
              <Plus size={14} /> Add Role
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-sm"
              disabled={roles.saving}
              onClick={() => roles.save()}
            >
              <Save size={14} /> {roles.saving ? 'Saving…' : 'Save Timeline'}
            </button>
          </div>
        </div>

        {roles.data.map((r, idx) => (
          <div key={r.id} className="adm-subbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span className="adm-pill accent">
                {r.company} · {r.period}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => moveRole(idx, -1)}>
                  <ArrowUp size={13} />
                </button>
                <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => moveRole(idx, 1)}>
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() => roles.setData(roles.data!.filter((_, i) => i !== idx))}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <div className="adm-grid-3">
              <div className="adm-field">
                <label>Company</label>
                <input
                  className="adm-input"
                  value={r.company}
                  onChange={(e) => {
                    const next = [...roles.data!];
                    next[idx] = { ...next[idx], company: e.target.value };
                    roles.setData(next);
                  }}
                />
              </div>
              <div className="adm-field">
                <label>Job Title</label>
                <input
                  className="adm-input"
                  value={r.title}
                  onChange={(e) => {
                    const next = [...roles.data!];
                    next[idx] = { ...next[idx], title: e.target.value };
                    roles.setData(next);
                  }}
                />
              </div>
              <div className="adm-field">
                <label>Period</label>
                <input
                  className="adm-input"
                  value={r.period}
                  onChange={(e) => {
                    const next = [...roles.data!];
                    next[idx] = { ...next[idx], period: e.target.value };
                    roles.setData(next);
                  }}
                />
              </div>
            </div>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Location</label>
                <input
                  className="adm-input"
                  value={r.location}
                  onChange={(e) => {
                    const next = [...roles.data!];
                    next[idx] = { ...next[idx], location: e.target.value };
                    roles.setData(next);
                  }}
                />
              </div>
              <div className="adm-field" style={{ justifyContent: 'flex-end' }}>
                <label className="adm-toggle" style={{ paddingTop: 22 }}>
                  <input
                    type="checkbox"
                    checked={r.current}
                    onChange={(e) => {
                      const next = [...roles.data!];
                      next[idx] = { ...next[idx], current: e.target.checked };
                      roles.setData(next);
                    }}
                  />
                  Current Role
                </label>
              </div>
            </div>
            <div className="adm-field">
              <label>Intro Summary</label>
              <textarea
                className="adm-textarea"
                value={r.intro}
                onChange={(e) => {
                  const next = [...roles.data!];
                  next[idx] = { ...next[idx], intro: e.target.value };
                  roles.setData(next);
                }}
              />
            </div>
            <div className="adm-field" style={{ marginBottom: 0 }}>
              <label>Key Highlights (one per line)</label>
              <textarea
                className="adm-textarea"
                value={r.bullets.join('\n')}
                onChange={(e) => {
                  const next = [...roles.data!];
                  next[idx] = {
                    ...next[idx],
                    bullets: e.target.value.split('\n'),
                  };
                  roles.setData(next);
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── About Page Editor ───────────────────────────────────────────────────────

export function AboutEditor({ onToast }: { onToast: (m: string, e?: boolean) => void }) {
  const { data, setData, saving, save } = useSectionState<AboutContent>('about', onToast);
  if (!data) return <div className="adm-card">Loading About page…</div>;

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="About Page — Story & Photos"
          desc="Edit hero, biography, café & stage photos, proof points, and education."
          saving={saving}
          onSave={() => save()}
        />
        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Hero Line 1</label>
            <input className="adm-input" value={data.heroLine1} onChange={(e) => setData({ ...data, heroLine1: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Hero Accent</label>
            <input className="adm-input" value={data.heroAccent} onChange={(e) => setData({ ...data, heroAccent: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Hero Line 3</label>
            <input className="adm-input" value={data.heroLine3} onChange={(e) => setData({ ...data, heroLine3: e.target.value })} />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead</label>
          <textarea className="adm-textarea" value={data.heroLead} onChange={(e) => setData({ ...data, heroLead: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Opening Story Paragraph</label>
          <textarea className="adm-textarea" value={data.introLargeParagraph} onChange={(e) => setData({ ...data, introLargeParagraph: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Body Paragraphs (separate with blank line)</label>
          <textarea
            className="adm-textarea"
            style={{ minHeight: 160 }}
            value={data.introParagraphs.join('\n\n')}
            onChange={(e) =>
              setData({
                ...data,
                introParagraphs: e.target.value.split(/\n\s*\n/).filter(Boolean),
              })
            }
          />
        </div>
        <div className="adm-grid-2">
          <ImageField
            label="Editorial Café Photo"
            value={data.introPhotoSrc}
            folder="about"
            onToast={onToast}
            onChange={(url) => setData({ ...data, introPhotoSrc: url })}
          />
          <ImageField
            label="On-Stage Leadership Photo"
            value={data.stagePhotoSrc}
            folder="about"
            onToast={onToast}
            onChange={(url) => setData({ ...data, stagePhotoSrc: url })}
          />
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h3 className="adm-card-title">Education &amp; Development</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="adm-btn adm-btn-ghost adm-btn-sm"
              onClick={() =>
                setData({
                  ...data,
                  educationList: [
                    ...data.educationList,
                    { year: '2026', degree: 'New Qualification', school: 'Institution' },
                  ],
                })
              }
            >
              <Plus size={14} /> Add Entry
            </button>
            <button type="button" className="adm-btn adm-btn-sm" disabled={saving} onClick={() => save()}>
              <Save size={14} /> Save
            </button>
          </div>
        </div>
        {data.educationList.map((ed, idx) => (
          <div key={idx} className="adm-subbox">
            <div className="adm-grid-3">
              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label>Year / Status</label>
                <input
                  className="adm-input"
                  value={ed.year}
                  onChange={(e) => {
                    const next = [...data.educationList];
                    next[idx] = { ...next[idx], year: e.target.value };
                    setData({ ...data, educationList: next });
                  }}
                />
              </div>
              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label>Degree / Program</label>
                <input
                  className="adm-input"
                  value={ed.degree}
                  onChange={(e) => {
                    const next = [...data.educationList];
                    next[idx] = { ...next[idx], degree: e.target.value };
                    setData({ ...data, educationList: next });
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <div className="adm-field" style={{ flex: 1, marginBottom: 0 }}>
                  <label>Institution</label>
                  <input
                    className="adm-input"
                    value={ed.school}
                    onChange={(e) => {
                      const next = [...data.educationList];
                      next[idx] = { ...next[idx], school: e.target.value };
                      setData({ ...data, educationList: next });
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() =>
                    setData({
                      ...data,
                      educationList: data.educationList.filter((_, i) => i !== idx),
                    })
                  }
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Expertise & Insights Editor ─────────────────────────────────────────────

export function ExpertiseAndInsightsEditor({
  onToast,
}: {
  onToast: (m: string, e?: boolean) => void;
}) {
  const exp = useSectionState<ExpertisePageContent>('expertise', onToast);
  const ins = useSectionState<InsightsPageContent>('insights', onToast);
  if (!exp.data || !ins.data) return <div className="adm-card">Loading…</div>;

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="Expertise Page — Capabilities"
          desc="Edit hero copy and add, update, or remove capabilities."
          saving={exp.saving}
          onSave={() => exp.save()}
        />
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Title Line 1</label>
            <input className="adm-input" value={exp.data.heroTitleLine1} onChange={(e) => exp.setData({ ...exp.data!, heroTitleLine1: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Title Accent</label>
            <input className="adm-input" value={exp.data.heroTitleAccent} onChange={(e) => exp.setData({ ...exp.data!, heroTitleAccent: e.target.value })} />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead</label>
          <input className="adm-input" value={exp.data.heroLead} onChange={(e) => exp.setData({ ...exp.data!, heroLead: e.target.value })} />
        </div>
        {exp.data.capabilities.map((c, idx) => (
          <div key={idx} className="adm-subbox">
            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Number</label>
                <input
                  className="adm-input"
                  value={c.num}
                  onChange={(e) => {
                    const next = [...exp.data!.capabilities];
                    next[idx] = { ...next[idx], num: e.target.value };
                    exp.setData({ ...exp.data!, capabilities: next });
                  }}
                />
              </div>
              <div className="adm-field">
                <label>Capability Title</label>
                <input
                  className="adm-input"
                  value={c.title}
                  onChange={(e) => {
                    const next = [...exp.data!.capabilities];
                    next[idx] = { ...next[idx], title: e.target.value };
                    exp.setData({ ...exp.data!, capabilities: next });
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="adm-input"
                value={c.body}
                onChange={(e) => {
                  const next = [...exp.data!.capabilities];
                  next[idx] = { ...next[idx], body: e.target.value };
                  exp.setData({ ...exp.data!, capabilities: next });
                }}
              />
              <button
                type="button"
                className="adm-btn adm-btn-danger adm-btn-sm"
                onClick={() =>
                  exp.setData({
                    ...exp.data!,
                    capabilities: exp.data!.capabilities.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="adm-btn adm-btn-ghost adm-btn-sm"
          onClick={() =>
            exp.setData({
              ...exp.data!,
              capabilities: [
                ...exp.data!.capabilities,
                { num: `00${exp.data!.capabilities.length + 1}`, title: 'New Capability', body: '' },
              ],
            })
          }
        >
          <Plus size={14} /> Add Capability
        </button>
      </div>

      <div className="adm-card">
        <SaveBar
          title="Insights Page — Perspectives"
          desc="Edit hero copy and add, update, or remove perspectives."
          saving={ins.saving}
          onSave={() => ins.save()}
        />
        {ins.data.insights.map((item, idx) => (
          <div key={idx} className="adm-subbox">
            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Number</label>
                <input
                  className="adm-input"
                  value={item.num}
                  onChange={(e) => {
                    const next = [...ins.data!.insights];
                    next[idx] = { ...next[idx], num: e.target.value };
                    ins.setData({ ...ins.data!, insights: next });
                  }}
                />
              </div>
              <div className="adm-field">
                <label>Title</label>
                <input
                  className="adm-input"
                  value={item.title}
                  onChange={(e) => {
                    const next = [...ins.data!.insights];
                    next[idx] = { ...next[idx], title: e.target.value };
                    ins.setData({ ...ins.data!, insights: next });
                  }}
                />
              </div>
            </div>
            <div className="adm-field">
              <label>Body</label>
              <textarea
                className="adm-textarea"
                value={item.body}
                onChange={(e) => {
                  const next = [...ins.data!.insights];
                  next[idx] = { ...next[idx], body: e.target.value };
                  ins.setData({ ...ins.data!, insights: next });
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="adm-input"
                value={item.caption}
                placeholder="Footnote caption"
                onChange={(e) => {
                  const next = [...ins.data!.insights];
                  next[idx] = { ...next[idx], caption: e.target.value };
                  ins.setData({ ...ins.data!, insights: next });
                }}
              />
              <button
                type="button"
                className="adm-btn adm-btn-danger adm-btn-sm"
                onClick={() =>
                  ins.setData({
                    ...ins.data!,
                    insights: ins.data!.insights.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="adm-btn adm-btn-ghost adm-btn-sm"
          onClick={() =>
            ins.setData({
              ...ins.data!,
              insights: [
                ...ins.data!.insights,
                { num: `0${ins.data!.insights.length + 1}`, title: 'New Perspective', body: '', caption: '' },
              ],
            })
          }
        >
          <Plus size={14} /> Add Perspective
        </button>
      </div>
    </div>
  );
}

// ─── Contact & Privacy Editor ────────────────────────────────────────────────

export function ContactAndPrivacyEditor({
  onToast,
}: {
  onToast: (m: string, e?: boolean) => void;
}) {
  const contact = useSectionState<ContactPageContent>('contact', onToast);
  const privacy = useSectionState<PrivacyPageContent>('privacy', onToast);
  if (!contact.data || !privacy.data) return <div className="adm-card">Loading…</div>;

  return (
    <div>
      <div className="adm-card">
        <SaveBar
          title="Contact Page"
          desc="Edit Contact headings, direct contact copy, and opportunity dropdown options."
          saving={contact.saving}
          onSave={() => contact.save()}
        />
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Hero Line 1</label>
            <input className="adm-input" value={contact.data.heroTitleLine1} onChange={(e) => contact.setData({ ...contact.data!, heroTitleLine1: e.target.value })} />
          </div>
          <div className="adm-field">
            <label>Hero Accent</label>
            <input className="adm-input" value={contact.data.heroTitleAccent} onChange={(e) => contact.setData({ ...contact.data!, heroTitleAccent: e.target.value })} />
          </div>
        </div>
        <div className="adm-field">
          <label>Hero Lead</label>
          <textarea className="adm-textarea" value={contact.data.heroLead} onChange={(e) => contact.setData({ ...contact.data!, heroLead: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Direct Contact Lead</label>
          <textarea className="adm-textarea" value={contact.data.directLead} onChange={(e) => contact.setData({ ...contact.data!, directLead: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Opportunity Options (one per line)</label>
          <textarea
            className="adm-textarea"
            value={contact.data.opportunityOptions.join('\n')}
            onChange={(e) =>
              contact.setData({
                ...contact.data!,
                opportunityOptions: e.target.value.split('\n').filter((x) => x.trim()),
              })
            }
          />
        </div>
      </div>

      <div className="adm-card">
        <SaveBar
          title="Privacy Page"
          desc="Edit the privacy notice shown on /privacy."
          saving={privacy.saving}
          onSave={() => privacy.save()}
        />
        <div className="adm-field">
          <label>Section Heading</label>
          <input className="adm-input" value={privacy.data.sectionHeading} onChange={(e) => privacy.setData({ ...privacy.data!, sectionHeading: e.target.value })} />
        </div>
        <div className="adm-field">
          <label>Paragraphs (separate with blank line)</label>
          <textarea
            className="adm-textarea"
            style={{ minHeight: 160 }}
            value={privacy.data.paragraphs.join('\n\n')}
            onChange={(e) =>
              privacy.setData({
                ...privacy.data!,
                paragraphs: e.target.value.split(/\n\s*\n/).filter(Boolean),
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
