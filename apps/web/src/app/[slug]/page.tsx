import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getContent, basePath, siteUrl } from '../../lib/content';
import { PlumbingPage, pageSlugs } from '../../components/plumbing-page';
export const dynamicParams = false;
export function generateStaticParams() { return pageSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const c = getContent(); const service = c.services.find(item => item.slug === slug);
  const meta = c.seo[slug as keyof typeof c.seo]; const title = service ? `${service.label} i Oslo | ${c.brand}` : meta?.title;
  const description = service?.meta ?? meta?.description; const url = `${siteUrl}${basePath}/${slug}/`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, locale: 'nb_NO', type: 'website' } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; if (!pageSlugs.includes(slug)) notFound();
  return <PlumbingPage content={getContent()} slug={slug} basePath={basePath}/>;
}
