'use client';

import { usePathname } from 'next/navigation';
import type { GlobalContent } from '@/lib/site-defaults';
import SiteAlert from './SiteAlert';
import Header from './Header';
import Footer from './Footer';
import MotionEngine from './MotionEngine';

export default function PublicChrome({
  global,
  children,
}: {
  global: GlobalContent;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) {
    return <>{children}</>;
  }
  return (
    <>
      <MotionEngine />
      <a className="skip" href="#main">
        Skip to content
      </a>
      {global.siteAlertEnabled && <SiteAlert text={global.siteAlertText} />}
      <Header brandFirst={global.brandFirst} brandSecond={global.brandSecond} />
      <main id="main">{children}</main>
      <Footer global={global} />
    </>
  );
}
