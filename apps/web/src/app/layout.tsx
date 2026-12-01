import type { ReactNode } from 'react';
import { getContent, basePath } from '../lib/content';
import { SiteChrome } from '../components/site-chrome';
import './globals.css';
import { MotionController } from '../components/motion-controller';
export const metadata = { robots: { index: false, follow: false }, icons: { icon: `${basePath}/favicon.ico` } };
export default function Layout({ children }: { children: ReactNode }) {
  const content = getContent();
  return <html lang="nb"><body className="bg-white font-sans text-ink antialiased"><MotionController/><SiteChrome content={content} basePath={basePath}>{children}</SiteChrome></body></html>;
}
