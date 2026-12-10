import { ImageResponse } from 'next/og';
import { ogHeroB64 } from './og-hero-b64';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Michael Medhat — Creative Strategy Consultant & Regional Brand Advisor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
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
        <img
          src={ogHeroB64}
          style={{
            height: 630,
            width: 507,
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
