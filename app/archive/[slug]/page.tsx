import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArchiveItemById } from '@/lib/cms';
import { assetSrc } from '@/lib/data';
import GalleryFigure from '@/components/GalleryFigure';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getArchiveItemById(slug);
  if (!item) return {};
  const ogImage = item.image ? assetSrc(item.image) : '/assets/hero-olive-original-v7.webp';
  return {
    title: `${item.title} — ${item.client}`,
    description: item.summary,
    openGraph: {
      images: [{ url: ogImage, alt: `${item.title} — ${item.client}` }],
    },
    twitter: {
      card: 'summary_large_image',
      images: [ogImage],
    },
  };
}

export default async function ArchivePage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getArchiveItemById(slug);
  if (!item) notFound();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span>/</span>
            <Link href="/work">Work</Link>
            <span>/</span>
            <span>{item.title}</span>
          </div>
          <div className="eyebrow">PORTFOLIO ARCHIVE / {item.year}</div>
          <h1>{item.title}</h1>
          <p className="lead">{item.summary}</p>
          <div className="case-meta">
            <span>{item.client}</span>
            <span>{item.status}</span>
            <span>{item.category}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container case-hero">
          <div>
            <h2>
              Project
              <br />
              <span className="accent">record.</span>
            </h2>
            <p className="lead">{item.summary}</p>
            <p>
              <strong>Role / credit:</strong>{' '}
              {item.credit || 'See the source portfolio for precise project credits.'}
            </p>
            <p>
              <strong>Evidence:</strong> {item.source}
            </p>
            {item.note && <p className="brands-caption">{item.note}</p>}
            <div className="links-bar">
              {item.url && (
                <a
                  className="btn ghost"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VIEW ORIGINAL SOURCE ↗
                </a>
              )}
              <Link href="/work" className="btn">
                BACK TO ALL WORK ↗
              </Link>
            </div>
          </div>

          <div className="case-photo">
            {item.image ? (
              <img
                src={assetSrc(item.image)}
                alt={`${item.title} original work`}
                loading="lazy"
              />
            ) : (
              <span className="media-pending">PROJECT IMAGE / SOURCE MEDIA NOT AVAILABLE</span>
            )}
          </div>
        </div>
      </section>

      {item.customSections && item.customSections.length > 0 && (
        <section className="section">
          <div className="container">
            {item.customSections.map((sec) => (
              <div key={sec.id} className="case-copy">
                <div>
                  {sec.eyebrow && (
                    <div className="eyebrow" style={{ marginBottom: 8 }}>
                      {sec.eyebrow}
                    </div>
                  )}
                  <h2>{sec.heading}</h2>
                </div>
                <div>
                  {sec.body && <p style={{ whiteSpace: 'pre-wrap' }}>{sec.body}</p>}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.image && (
                    <div style={{ marginTop: 18 }}>
                      <GalleryFigure
                        src={sec.image}
                        caption={sec.imageCaption || sec.heading}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {item.gallery && item.gallery.length > 0 && (
        <section className="section" style={{ background: 'var(--bg2)' }}>
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">VISUAL GALLERY</div>
                <h2>
                  Project
                  <br />
                  <span className="accent">visuals.</span>
                </h2>
              </div>
              <p>Tap any frame to enlarge in full-screen preview.</p>
            </div>
            <div className="gallery">
              {item.gallery.map((g, i) => (
                <GalleryFigure
                  key={i}
                  src={g.src}
                  caption={g.caption}
                  alt={g.alt}
                  lightboxAlt={g.lightboxAlt}
                />
              ))}
            </div>
            <div className="links-bar">
              <Link href="/work" className="btn ghost">
                BACK TO ALL WORK ↗
              </Link>
              <Link href="/contact" className="btn">
                DISCUSS A PROJECT ↗
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
