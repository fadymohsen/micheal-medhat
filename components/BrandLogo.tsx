'use client';

import { useState } from 'react';
import { assetSrc } from '@/lib/data';

interface BrandLogoProps {
  name: string;
  domain: string;
  logoUrl?: string;
  wide?: boolean;
  altSuffix?: string;
}

interface LogoConfig {
  src: string | null;
  wide?: boolean;
}

const LOGO_OVERRIDES: Record<string, LogoConfig> = {
  'amgen.com': {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amgen.svg',
    wide: true,
  },
  'jamjoompharma.com': {
    src: 'https://icon.horse/icon/jamjoompharma.com',
  },
  'spimaco.com.sa': {
    src: 'https://icon.horse/icon/spimaco.com.sa',
  },
  'visitsaudi.com': {
    src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Visit_Saudi_Logo.svg',
    wide: true,
  },
  'dwtc.com': {
    src: '/assets/brands/dwtc.png',
  },
  'totalenergies.com': {
    src: 'https://upload.wikimedia.org/wikipedia/fr/f/f7/Logo_TotalEnergies.svg',
    wide: true,
  },
  'sta.gov.sa': {
    src: '/assets/brands/sta.png',
  },
  'cr7footwear.com': {
    src: 'https://1000logos.net/wp-content/uploads/2019/05/Cristiano-Ronaldo-logo.jpg',
    wide: true,
  },
};

export default function BrandLogo({
  name,
  domain,
  logoUrl,
  wide,
  altSuffix = 'brand icon',
}: BrandLogoProps) {
  const override = LOGO_OVERRIDES[domain];
  const resolvedSrc = logoUrl
    ? assetSrc(logoUrl)
    : override !== undefined
      ? override.src
      : domain
        ? `https://www.google.com/s2/favicons?domain=${domain}&sz=128`
        : null;

  const isWide = wide ?? (logoUrl ? false : Boolean(override?.wide));
  const [missing, setMissing] = useState(!resolvedSrc);

  const imgStyle: React.CSSProperties | undefined = isWide
    ? {
        width: 'auto',
        maxWidth: '100%',
        height: '48px',
      }
    : undefined;

  return (
    <div className={`brand-logo${missing ? ' missing' : ''}`} title={name}>
      {resolvedSrc && !missing && (
        <img
          src={resolvedSrc}
          alt={`${name} ${altSuffix}`}
          loading="lazy"
          style={imgStyle}
          onError={() => setMissing(true)}
        />
      )}
      <span className="brand-fallback">{name}</span>
    </div>
  );
}
