import type { Metadata } from 'next';
import { getBrandsContent } from '@/lib/cms';
import BrandLogo from '@/components/BrandLogo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Brands & Markets — Global Client Experience',
  description:
    'Client and brand experience developed across agencies, teams and markets — categorized by industry.',
};

export default async function BrandsPage() {
  const content = await getBrandsContent();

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
        <div className="container brand-groups">
          {content.groups.map((group) => (
            <div key={group.groupName} className="brand-group">
              <div className="brand-group-label">{group.groupName}</div>
              <div className="brand-grid">
                {group.brands.map((b) => (
                  <BrandLogo
                    key={`${b.name}-${b.domain}`}
                    name={b.name}
                    domain={b.domain}
                    logoUrl={b.logoUrl}
                    wide={b.wide}
                  />
                ))}
              </div>
            </div>
          ))}
          <p className="brands-caption">{content.caption}</p>
        </div>
      </section>
    </>
  );
}
