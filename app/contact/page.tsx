import type { Metadata } from 'next';
import { getContactPageContent, getGlobalContent } from '@/lib/cms';
import ContactForm from '@/components/ContactForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Contact — Let's Discuss What's Next",
  description:
    'New brand challenges, integrated projects, strategic partnerships or regional leadership opportunities.',
};

export default async function ContactPage() {
  const [content, global] = await Promise.all([getContactPageContent(), getGlobalContent()]);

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
        <div className="container contact-layout">
          <div>
            <div className="eyebrow">{content.directEyebrow}</div>
            <h2>
              {content.directTitleLine1}
              <br />
              <span className="accent">{content.directTitleAccent}</span>
            </h2>
            <p className="lead">{content.directLead}</p>
            <div className="links-bar">
              <a className="btn ghost" href={`mailto:${global.contactEmail}`}>
                EMAIL ME ↗
              </a>
              <a
                className="btn ghost"
                href={global.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>
          <ContactForm
            contactEmail={global.contactEmail}
            formHelpText={content.formHelpText}
            opportunityOptions={content.opportunityOptions}
          />
        </div>
      </section>
    </>
  );
}
