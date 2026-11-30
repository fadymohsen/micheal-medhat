import Link from 'next/link';
import { DEFAULT_GLOBAL, type GlobalContent } from '@/lib/site-defaults';

export default function Footer({ global = DEFAULT_GLOBAL }: { global?: GlobalContent }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brandmark">
            {global.brandFirst}<span>.</span>{global.brandSecond}
          </Link>
          <div style={{ color: 'var(--muted)', fontSize: '.82rem', marginTop: '8px' }}>
            {global.footerTagline}
          </div>
        </div>
        <div className="footer-links">
          <Link href="/experience">Experience ↗</Link>
          <a href={global.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={global.behanceUrl} target="_blank" rel="noopener noreferrer">
            Behance ↗
          </a>
          <a href={global.adsOfTheWorldUrl} target="_blank" rel="noopener noreferrer">
            Ads of the World ↗
          </a>
          <a href={`mailto:${global.contactEmail}`}>Email ↗</a>
          <Link href="/privacy">Privacy ↗</Link>
        </div>
      </div>
      <div className="container">
        <small>{global.footerCopyright}</small>
      </div>
    </footer>
  );
}
