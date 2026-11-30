import type { Metadata } from 'next';
import Link from 'next/link';
import { getExpertisePageContent } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Expertise — Creative Leadership & Brand Strategy Capabilities',
  description:
    'Strategic thinking and creative execution capabilities: creative leadership, healthcare communication, brand strategy, campaigns, experiential events and creative technology.',
};

export default async function ExpertisePage() {
  const content = await getExpertisePageContent();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span>/</span>
            <span>{content.heroEyebrow}</span>
          </div>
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
        <div className="container">
          <div className="grid">
            {content.capabilities.map(({ num, title, body }, i) => (
              <article key={i} className="panel">
                <div className="eyebrow">{num} / CAPABILITY</div>
                <h3>{title}</h3>
                <p style={{ color: 'var(--muted)' }}>{body}</p>
              </article>
            ))}
          </div>
          <div className="button-row">
            <Link href="/work" className="btn">
              {content.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
