import type { Metadata } from 'next';
import { getInsightsPageContent } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Insights — Perspectives on Strategy & Creative Direction',
  description:
    'Short perspectives on strategy, healthcare communication, the craft of creative direction, and regional storytelling.',
};

export default async function InsightsPage() {
  const content = await getInsightsPageContent();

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
        <div className="container grid">
          {content.insights.map(({ num, title, body, caption }, i) => (
            <article key={i} className="panel">
              <div className="eyebrow">PERSPECTIVE {num}</div>
              <h3>{title}</h3>
              <p>{body}</p>
              <p className="brands-caption">{caption}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
