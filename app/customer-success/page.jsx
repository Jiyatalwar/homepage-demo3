import SourcePage from '@/components/SourcePage';
import { PAGES } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

const PATH = '/customer-success';
const page = PAGES[PATH];

export const metadata = pageMeta({
  title: page.meta.title,
  description: page.meta.description,
  path: PATH,
});

export default function Page() {
  return <SourcePage page={page} eyebrow="Customer Success" cta={false} />;
}
