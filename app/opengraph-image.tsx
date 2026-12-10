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
          flexDirection: 'row',
          backgroundColor: '#101c26',
        }}
      >
        {/* Left — text */}
        <div
          style={{
            width: 720,
            height: 630,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '60px 56px',
            backgroundColor: '#101c26',
          }}
        >
          <div style={{ display: 'flex', color: '#d2b16c', fontSize: 14, letterSpacing: 4, marginBottom: 24 }}>
            CREATIVE STRATEGY CONSULTANT
          </div>
          <div style={{ display: 'flex', color: '#f6f1e9', fontSize: 64, fontWeight: 900, marginBottom: 20 }}>
            Michael Medhat
          </div>
          <div style={{ display: 'flex', color: '#aab5b8', fontSize: 19, maxWidth: 480 }}>
            Regional brand advisor helping leadership teams with creative direction and brand experiences.
          </div>
          <div style={{ display: 'flex', color: '#d2b16c', fontSize: 15, marginTop: 36, letterSpacing: 2 }}>
            michaelmedhat.com
          </div>
        </div>

        {/* Right — photo */}
        <div
          style={{
            width: 480,
            height: 630,
            display: 'flex',
            backgroundColor: '#101c26',
            overflow: 'hidden',
          }}
        >
          <img src={ogHeroB64} style={{ height: 630, width: 507 }} />
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
