import { notFound } from 'next/navigation';
import SourcePage from '@/components/SourcePage';
import { PAGES } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

const PREFIX = '/customer-success/';

/** Only the worked example is in lib/content.js today. When the control panel exposes
 *  these records, replace this with a fetch and keep the same return shape. */
export function generateStaticParams() {
  return Object.keys(PAGES)
    .filter((p) => p.startsWith(PREFIX))
    .map((p) => ({ slug: p.slice(PREFIX.length) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = PAGES[PREFIX + slug];
  if (!page) return {};
  return pageMeta({ title: page.meta.title, description: page.meta.description, path: PREFIX + slug });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = PAGES[PREFIX + slug];
  if (!page) notFound();
  return <SourcePage page={page} eyebrow="Customer Success" />;
}
