import { ImageResponse } from 'next/og';
import { getGlobalContent } from '@/lib/cms';
import { ogHeroB64 } from './og-hero-b64';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Michael Medhat — Creative Strategy Consultant & Regional Brand Advisor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const global = await getGlobalContent();

  let imgSrc = ogHeroB64;

  if (global.ogImage) {
    try {
      const res = await fetch(global.ogImage);
      const buf = await res.arrayBuffer();
      const mime = global.ogImage.endsWith('.png') ? 'png' : 'jpeg';
      imgSrc = `data:image/${mime};base64,${Buffer.from(buf).toString('base64')}`;
    } catch {
      // fall back to bundled default
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#101c26',
        }}
      >
        <img src={imgSrc} style={{ height: 630, width: 507 }} />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
