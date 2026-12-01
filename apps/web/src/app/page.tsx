import type { Metadata } from 'next';
import { getContent, basePath, siteUrl } from '../lib/content';
import { PlumbingPage } from '../components/plumbing-page';
export function generateMetadata(): Metadata {
  const c = getContent(); const url = `${siteUrl}${basePath}/`;
  return { title: c.seo.home.title, description: c.seo.home.description, alternates: { canonical: url }, openGraph: { title: c.seo.home.title, description: c.seo.home.description, url, locale: 'nb_NO', type: 'website', images: [{ url: `${siteUrl}${basePath}/images/team-hero.webp`, width: 1600, height: 728, alt: c.home.photoAlt }] } };
}
export default function Home() {
  const c = getContent();
  const schema = { '@context': 'https://schema.org', '@type': 'Plumber', name: c.brand, url: `${siteUrl}${basePath}/`, telephone: c.contact.phoneHref.slice(4), email: c.contact.email, description: c.seo.home.description, address: { '@type': 'PostalAddress', streetAddress: c.contact.address, postalCode: c.schema.postalCode, addressLocality: c.schema.addressLocality, addressCountry: c.schema.addressCountry } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/><PlumbingPage content={c} basePath={basePath}/></>;
}
