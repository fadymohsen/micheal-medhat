'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import {
  Cloud,
  fetchSimpleIcons,
  ICloud,
  renderSimpleIcon,
  SimpleIcon,
} from 'react-icon-cloud';
import { assetSrc } from '@/lib/data';

export const cloudProps: Omit<ICloud, 'children'> = {
  containerProps: {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      paddingTop: 0,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 1.55,
    activeCursor: 'pointer',
    tooltip: 'native',
    initial: [0.077, -0.077],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: '#0000',
    maxSpeed: 0.0384,
    minSpeed: 0.0173,
    radiusX: 1.05,
    radiusY: 0.9,
    radiusZ: 1.05,
    noMouse: false,
  },
};

export const renderCustomIcon = (icon: SimpleIcon, theme: string) => {
  const bgHex = theme === 'light' ? '#f3f2ef' : '#080510';
  const fallbackHex = theme === 'light' ? '#6e6e73' : '#ffffff';
  const minContrastRatio = theme === 'dark' ? 2 : 1.2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: React.MouseEvent) => e.preventDefault(),
    },
  });
};

export type DynamicCloudProps = {
  iconSlugs: string[];
};

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

export function IconCloud({ iconSlugs }: DynamicCloudProps) {
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<IconData | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    setMounted(true);
    fetchSimpleIcons({ slugs: iconSlugs }).then(setData);
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!data) return null;

    return Object.values(data.simpleIcons).map((icon) =>
      renderCustomIcon(icon, theme || 'dark')
    );
  }, [data, theme]);

  if (!mounted || !renderedIcons) return null;

  return (
    <Cloud {...cloudProps}>
      <>{renderedIcons}</>
    </Cloud>
  );
}

/* ── Brand Logo 3D Sphere Cloud (Michael Medhat's Real Portfolio Brands) ─── */

export interface CloudBrandItem {
  name: string;
  domain: string;
  logoUrl?: string;
  wide?: boolean;
}

const BRAND_LOGO_OVERRIDES: Record<string, string> = {
  'amgen.com': 'https://commons.wikimedia.org/wiki/Special:FilePath/Amgen.svg',
  'jamjoompharma.com': 'https://icon.horse/icon/jamjoompharma.com',
  'spimaco.com.sa': 'https://icon.horse/icon/spimaco.com.sa',
  'visitsaudi.com': 'https://commons.wikimedia.org/wiki/Special:FilePath/Visit_Saudi_Logo.svg',
  'dwtc.com': '/assets/brands/dwtc.png',
  'totalenergies.com': 'https://upload.wikimedia.org/wikipedia/fr/f/f7/Logo_TotalEnergies.svg',
  'sta.gov.sa': '/assets/brands/sta.png',
  'cr7footwear.com': 'https://1000logos.net/wp-content/uploads/2019/05/Cristiano-Ronaldo-logo.jpg',
};

function resolveBrandSrc(b: CloudBrandItem): string | null {
  if (b.logoUrl) return assetSrc(b.logoUrl);
  if (BRAND_LOGO_OVERRIDES[b.domain]) return BRAND_LOGO_OVERRIDES[b.domain];
  if (b.domain) return `https://www.google.com/s2/favicons?domain=${b.domain}&sz=128`;
  return null;
}

export function BrandIconCloud({
  brands,
  cloudKey = 'all',
}: {
  brands: CloudBrandItem[];
  cloudKey?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  const nodes = useMemo(() => {
    const valid = brands
      .map((b) => ({ ...b, src: resolveBrandSrc(b) }))
      .filter((b): b is CloudBrandItem & { src: string } => Boolean(b.src));

    if (!valid.length) return [];

    // Keep all 16 unique brands intact on ALL; repeat only small single-sector filters so sphere stays full
    const repeat = valid.length >= 12 ? 1 : Math.max(1, Math.ceil(12 / valid.length));
    return Array.from({ length: repeat }, (_, r) =>
      valid.map((item, idx) => ({ ...item, uid: `${item.name}-${r}-${idx}` }))
    ).flat();
  }, [brands]);

  return (
    <div ref={hostRef} className="mm-brand-cloud-canvas">
      {inView && nodes.length > 0 ? (
        <Cloud
          key={cloudKey}
          id={`mm-brand-cloud-${cloudKey.replace(/[^a-z0-9]/gi, '-')}`}
          {...cloudProps}
          canvasProps={{
            style: {
              width: 'min(100%, 76vh)',
              height: 'min(100%, 56vh)',
              maxWidth: '760px',
              maxHeight: '500px',
            },
          }}
        >
          {nodes.map((item) => (
            <a
              key={item.uid}
              href="#brands"
              title={item.name}
              onClick={(e) => e.preventDefault()}
            >
              <img
                src={item.src}
                alt={item.name}
                width={56}
                height={56}
                style={{ objectFit: 'contain' }}
              />
            </a>
          ))}
        </Cloud>
      ) : (
        <div className="mm-cloud-placeholder" aria-hidden="true" />
      )}
    </div>
  );
}
