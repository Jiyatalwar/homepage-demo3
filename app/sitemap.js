import { PAGES } from '@/lib/content';
import { SITE } from '@/lib/seo';

/** Generated from the routes that exist, so it can never go stale the way a
 *  hand-maintained sitemap.xml does. The live site's sitemap still lists nine 404s. */
export default function sitemap() {
  const now = new Date();
  const paths = ['/', ...Object.keys(PAGES), '/contact-us', '/csr'];
  return [...new Set(paths)].map((p) => ({
    url: SITE + (p === '/' ? '' : p),
    lastModified: now,
    changeFrequency: p === '/' ? 'weekly' : 'monthly',
    priority: p === '/' ? 1 : 0.7,
  }));
}
