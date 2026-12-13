import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://michaelmedhat.com'
  ),
  title: 'Michael Medhat — Coming Soon',
  description:
    'Michael Medhat is a regional creative strategy consultant. Something new is on its way.',
  robots: 'noindex,nofollow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="navy">
      <body>{children}</body>
    </html>
  );
}
