import type { ReactNode } from 'react';
import type content from '../../content/nb-NO/site.json';
import { assetPath } from '@24t/core';
import { ActionLink, Icon } from '@24t/design-system';

type Props = { content: typeof content; basePath: string; children: ReactNode };
export function SiteChrome({ content: c, basePath: b, children }: Props) {
  const path = (value: string) => assetPath(b, value);
  return <>
    <div className="border-b border-line bg-paper px-gutter py-2 text-center text-xs text-muted">{c.preview}</div>
    <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-white focus:p-4" href="#main">{c.skip}</a>
    <header className="relative z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-gutter py-6 lg:px-12">
        <a href={path('/')} aria-label={c.brand} className="shrink-0"><img src={path('/images/logo-full.svg')} alt={c.brand} width="4110" height="640" className="h-7 w-auto md:h-9"/></a>
        <nav aria-label={c.mainNavigation} className="hidden items-center gap-7 text-sm font-medium lg:flex">{c.nav.map(item => <a className="py-3 underline-offset-8 hover:underline focus-visible:outline-blue" key={item.href} href={path(item.href)}>{item.label}</a>)}</nav>
        <a className="hidden items-center gap-3 text-sm font-semibold text-blue md:inline-flex" href={c.contact.phoneHref}><Icon name="phone" className="h-4 w-4"/>{c.contact.phone}</a>
        <details className="group lg:hidden"><summary className="cursor-pointer list-none rounded-button border border-line px-4 py-3 text-sm font-semibold focus-visible:outline-blue">{c.mobileMenu}<span aria-hidden="true" className="ml-3">☰</span></summary><nav aria-label={c.mobileNavigation} className="absolute left-0 right-0 top-full flex flex-col border-b border-line bg-white px-gutter py-4 shadow-sm">{c.nav.map(item => <a className="border-b border-line py-4 text-base" key={item.href} href={path(item.href)}>{item.label}</a>)}<a className="py-4 font-semibold text-blue" href={c.contact.phoneHref}>{c.contact.phone}</a></nav></details>
      </div>
    </header>
    {children}
    <footer className="bg-dark px-gutter pb-28 pt-16 text-white md:pb-12 lg:px-12">
      <div className="mx-auto max-w-site"><div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4"><div className="lg:col-span-2"><div className="flex items-center gap-4"><img src={path('/images/logo-mark.webp')} width="48" height="48" alt="" className="h-12 w-12 rounded-button bg-white p-1"/><p className="max-w-xs text-xl font-semibold tracking-tight">{c.brand}</p></div><p className="mt-6 max-w-sm text-base leading-relaxed text-on-dark">{c.footer.tagline}</p><p className="mt-4 text-xs text-on-dark">{c.footer.organization}</p></div><div><p className="mb-5 text-xs font-semibold uppercase tracking-widest text-on-dark">{c.footer.servicesLabel}</p><ul className="space-y-3 text-sm">{c.services.map(service => <li key={service.slug}><a href={path(`/${service.slug}/`)} className="underline-offset-4 hover:underline">{service.label}</a></li>)}</ul></div><div><p className="mb-5 text-xs font-semibold uppercase tracking-widest text-on-dark">{c.footer.contactLabel}</p><a className="text-lg font-semibold" href={c.contact.phoneHref}>{c.contact.phone}</a><a className="mt-3 block text-sm underline underline-offset-4" href={c.contact.emailHref}>{c.contact.email}</a><p className="mt-5 text-sm leading-relaxed text-on-dark">{c.contact.address}<br/>{c.contact.city}</p></div></div><div className="flex flex-col justify-between gap-5 border-t border-on-dark/30 pt-7 text-xs leading-relaxed text-on-dark md:flex-row"><p className="max-w-xl">{c.footer.note}</p><a className="underline underline-offset-4" href={path('/docs/')}>{c.footer.docsLabel}</a></div></div>
    </footer>
    <div className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-2 gap-3 border-t border-line bg-white p-3 pb-safe md:hidden"><ActionLink href={c.contact.phoneHref} urgent icon="phone" className="px-3 py-3">{c.contact.phone}</ActionLink><ActionLink href={c.contact.emailHref} secondary icon="mail" className="px-3 py-3">{c.contact.emailLabel}</ActionLink></div>
  </>;
}
