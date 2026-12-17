import { SITE } from '@/lib/seo';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/cgi-bin/'] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
