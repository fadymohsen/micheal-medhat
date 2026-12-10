import type { Metadata, Viewport } from 'next';
import './globals.css';
import './motion.css';
import ThemeProvider from '@/components/ThemeProvider';
import { LightboxProvider } from '@/components/Lightbox';
import PublicChrome from '@/components/PublicChrome';
import { getGlobalContent } from '@/lib/cms';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ),
  title: {
    default: 'Michael Medhat | Creative Strategy Consultant & Regional Brand Advisor',
    template: '%s | Michael Medhat',
  },
  description:
    'Michael Medhat is a regional creative strategy consultant advising brands and leadership teams on business challenges, communication platforms, brand experiences and creative execution.',
  robots: 'noindex,nofollow',
  openGraph: {
    siteName: 'Michael Medhat',
    type: 'website',
    images: [
      {
        url: '/assets/hero-olive-original-v7.webp',
        width: 1200,
        height: 630,
        alt: 'Michael Medhat — Creative Strategy Consultant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/hero-olive-original-v7.webp'],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const global = await getGlobalContent();

  return (
    <html lang="en" data-theme="navy" suppressHydrationWarning>
      <head>
        {/* Prevent theme flash — runs synchronously before paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=new URLSearchParams(location.search).get('theme')||localStorage.getItem('mm-theme')||'navy';if(['navy','forest'].includes(t))document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <LightboxProvider>
            <PublicChrome global={global}>{children}</PublicChrome>
          </LightboxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
