import Link from 'next/link';
import Band from '@/components/Band';
import Eyebrow from '@/components/Eyebrow';
import CsrInitiatives from '@/components/CsrInitiatives';
import CsrHero from '@/components/CsrHero';
import { pageMeta } from '@/lib/seo';

const PATH = '/csr';
const CSR_SERVICE_BACKGROUND_IMAGE = '';

export const metadata = pageMeta({
  title: 'Corporate Social Responsibility',
  description:
    'Learn how Binary Foundation supports education, seniors, environmental care, and skill-based learning through its CSR initiatives.',
  path: PATH,
});

export default function Page() {
  return (
    <>
      <CsrHero />

      <CsrInitiatives featured sectionBackground={CSR_SERVICE_BACKGROUND_IMAGE} />

      <Band tone="warm" className="csr-contact-band">
        <div className="csr-cta">
          <div>
            <Eyebrow>Get in touch</Eyebrow>
            <h2>Learn more about our community initiatives.</h2>
          </div>
          <Link className="btn btn-mag arrow" href="/contact-us">Contact us</Link>
        </div>
      </Band>
    </>
  );
}
