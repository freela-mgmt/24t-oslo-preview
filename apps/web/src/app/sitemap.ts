export const dynamic = 'force-static';
import { basePath, siteUrl } from '../lib/content';
import { pageSlugs } from '../components/plumbing-page';
export default function sitemap() { return ['', ...pageSlugs].map(slug => ({ url: `${siteUrl}${basePath}/${slug ? `${slug}/` : ''}` })); }
