import type { Metadata } from 'next';
import { getArchiveItems, getCaseStudies, getWorkPageContent } from '@/lib/cms';
import FilterableProjects from '@/components/FilterableProjects';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Work — Selected Case Studies & Portfolio Archive',
  description:
    'Detailed creative narratives and portfolio entries — all clickable, searchable and part of the same website.',
};

export default async function WorkPage() {
  const [content, caseStudies, archive] = await Promise.all([
    getWorkPageContent(),
    getCaseStudies(),
    getArchiveItems(),
  ]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a>
            <span>/</span>
            <span>{content.eyebrow}</span>
          </div>
          <div className="eyebrow">{content.eyebrow}</div>
          <h1>
            {content.titleLine1}
            <br />
            <span className="accent">{content.titleAccent}</span>
          </h1>
          <p className="lead">{content.lead}</p>
        </div>
      </section>

      <FilterableProjects
        caseStudies={caseStudies}
        archive={archive}
        content={content}
      />
    </>
  );
}
