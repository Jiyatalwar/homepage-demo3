import Link from 'next/link';
import Band from '@/components/Band';
import Eyebrow from '@/components/Eyebrow';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <Band tone="navy">
      <Eyebrow>404</Eyebrow>
      <h1 style={{ maxWidth: '18ch' }}>That page is not here.</h1>
      <p className="lede" style={{ marginTop: 22 }}>
        It may have moved, or it may be one of the pages still being migrated. Try the solutions
        index, or tell us what you were looking for.
      </p>
      <div className="cta-row">
        <Link className="btn btn-mag arrow" href="/">Back to the homepage</Link>
        <Link className="btn btn-gh" href="/contact-us">Contact us</Link>
      </div>
    </Band>
  );
}
