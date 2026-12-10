import { ImageResponse } from 'next/og';
import { readFileSync } from 'fs';
import { join } from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Michael Medhat — Creative Strategy Consultant & Regional Brand Advisor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const imgData = readFileSync(join(process.cwd(), 'public/assets/hero-olive-original-v7.webp'));
  const base64 = `data:image/webp;base64,${imgData.toString('base64')}`;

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
            width: 760,
            height: 630,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '60px 56px',
            backgroundColor: '#101c26',
          }}
        >
          <div
            style={{
              display: 'flex',
              color: '#d2b16c',
              fontSize: 15,
              letterSpacing: 5,
              marginBottom: 28,
              fontFamily: 'sans-serif',
            }}
          >
            CREATIVE STRATEGY CONSULTANT
          </div>
          <div
            style={{
              display: 'flex',
              color: '#f6f1e9',
              fontSize: 68,
              fontWeight: 900,
              marginBottom: 24,
              fontFamily: 'serif',
            }}
          >
            Michael Medhat
          </div>
          <div
            style={{
              display: 'flex',
              color: '#aab5b8',
              fontSize: 20,
              fontFamily: 'sans-serif',
              maxWidth: 500,
            }}
          >
            Regional brand advisor helping leadership teams with creative direction and brand experiences.
          </div>
          <div
            style={{
              display: 'flex',
              color: '#d2b16c',
              fontSize: 16,
              marginTop: 40,
              fontFamily: 'sans-serif',
              letterSpacing: 3,
            }}
          >
            michaelmedhat.com
          </div>
        </div>

        {/* Right — photo top-aligned */}
        <div
          style={{
            width: 440,
            height: 630,
            display: 'flex',
            overflow: 'hidden',
            backgroundColor: '#101c26',
          }}
        >
          <img
            src={base64}
            style={{
              height: 630,
              width: 507,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
