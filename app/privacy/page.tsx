import type { Metadata } from 'next';
import Link from 'next/link';
import { getPrivacyPageContent } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy — Michael Medhat',
};

export default async function PrivacyPage() {
  const content = await getPrivacyPageContent();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">{content.heroEyebrow}</div>
          <h1>
            {content.heroTitleLine1}
            <br />
            <span className="accent">{content.heroTitleAccent}</span>
          </h1>
          <p className="lead">{content.heroLead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '850px' }}>
          <h2>{content.sectionHeading}</h2>
          {content.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="button-row">
            <Link href="/" className="btn ghost">
              BACK HOME ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
