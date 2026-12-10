import { ImageResponse } from 'next/og';
import { readFileSync } from 'fs';
import { join } from 'path';

export const runtime = 'nodejs';
export const alt = 'Michael Medhat — Creative Strategy Consultant & Regional Brand Advisor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  const imgData = readFileSync(join(process.cwd(), 'public/assets/hero-olive-original-v7.webp'));
  const base64 = `data:image/webp;base64,${imgData.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#101c26',
        }}
      >
        {/* Left — text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '60px 56px',
            flex: 1,
          }}
        >
          <div
            style={{
              color: '#d2b16c',
              fontSize: 15,
              letterSpacing: 5,
              marginBottom: 28,
              fontFamily: 'sans-serif',
              textTransform: 'uppercase',
            }}
          >
            Creative Strategy Consultant
          </div>
          <div
            style={{
              color: '#f6f1e9',
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.08,
              marginBottom: 24,
              fontFamily: 'Georgia, serif',
            }}
          >
            Michael{'\n'}Medhat
          </div>
          <div
            style={{
              color: '#aab5b8',
              fontSize: 19,
              lineHeight: 1.6,
              fontFamily: 'sans-serif',
              maxWidth: 380,
            }}
          >
            Regional brand advisor helping leadership teams with creative direction and brand experiences.
          </div>
          <div
            style={{
              color: '#d2b16c',
              fontSize: 15,
              marginTop: 40,
              fontFamily: 'sans-serif',
              letterSpacing: 3,
            }}
          >
            michaelmedhat.com
          </div>
        </div>

        {/* Right — photo, top-aligned to show full head */}
        <div
          style={{
            width: 440,
            height: 630,
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <img
            src={base64}
            style={{
              height: '100%',
              width: 'auto',
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
