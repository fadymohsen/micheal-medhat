import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Michael Medhat';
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
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#101c26',
          color: '#f6f1e9',
          fontSize: 60,
        }}
      >
        Michael Medhat
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
