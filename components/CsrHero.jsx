import Link from 'next/link';
import Band from '@/components/Band';

const HERO_IMAGE =
  '/csr-img/01 1.jpg';
const HERO_LOGO = '/csr-img/image (1).jpg';

export const CSR_INTRO =
  'At Binary Foundation, we are committed to giving back. Our CSR initiatives focus on educating underprivileged children, assisting seniors, nurturing the environment, and providing skill-based learning for youth.';

export default function CsrHero() {
  return (
    <Band tone="white" className="csr-page-hero">
      <div className="csr-page-hero-layout">
        <div className="csr-hero">
          <div className="csr-title-lockup">
            <span>CSR</span>
            <span className="csr-title-divider" aria-hidden="true" />
            <img src={HERO_LOGO} alt="Binary Foundation logo" />
          </div>
          <h1>Creating a <span>positive impact in</span><br className="csr-title-break" />{' '}our communities.</h1>
          <p className="lede">{CSR_INTRO}</p>
          <Link className="csr-page-hero-link arrow" href="#csr-focus">Explore our CSR work</Link>
        </div>
        <div
          className="csr-page-hero-image"
          style={{ '--csr-hero-image': `url("${HERO_IMAGE}")` }}
          aria-hidden="true"
        />
      </div>
    </Band>
  );
}
