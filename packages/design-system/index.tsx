import type { ReactNode } from 'react';

export function Icon({ name, className = 'h-5 w-5' }: { name: 'arrow' | 'phone' | 'mail' | 'check' | 'pin'; className?: string }) {
  const paths = { arrow: 'M5 12h14M13 6l6 6-6 6', phone: 'M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z', mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7', check: 'm5 12 4 4L19 6', pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z' };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}
export function ActionLink({ href, children, secondary = false, urgent = false, icon = 'arrow', className = '' }: { href: string; children: ReactNode; secondary?: boolean; urgent?: boolean; icon?: 'arrow' | 'phone' | 'mail'; className?: string }) {
  return <a href={href} className={`press inline-flex min-h-12 items-center justify-center gap-4 rounded-button border px-6 py-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue ${secondary ? 'border-line bg-white text-ink' : urgent ? 'border-pink bg-pink text-white' : 'border-blue bg-blue text-white'} ${className}`}><Icon name={icon} className="h-4 w-4 shrink-0"/>{children}</a>;
}
export function SectionHeading({ eyebrow, title, description, dark = false }: { eyebrow: string; title: string; description?: string; dark?: boolean }) {
  return <div className="max-w-2xl"><p className={`mb-5 text-xs font-semibold uppercase tracking-widest ${dark ? 'text-on-dark' : 'text-blue'}`}>{eyebrow}</p><h2 className="whitespace-pre-line text-section-title font-semibold">{title}</h2>{description && <p className={`mt-6 max-w-lg text-base leading-relaxed md:text-lg ${dark ? 'text-on-dark' : 'text-muted'}`}>{description}</p>}</div>;
}
