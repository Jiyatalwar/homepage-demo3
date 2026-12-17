import Link from 'next/link';
import Band from '@/components/Band';
import HeroCarousel from '@/components/HeroCarousel';
import Eyebrow from '@/components/Eyebrow';
import HomeSolutionExplorer from '@/components/HomeSolutionExplorer';
import CaseStudyCard from '@/components/CaseStudyCard';
import CsrInitiatives from '@/components/CsrInitiatives';
import {
  WHY, CASES, INDUSTRIES,
} from '@/lib/content';
import { pageMeta } from '@/lib/seo';

const INDUSTRY_HUB_VIDEO_SRC = 'https://public-assets.content-platform.envatousercontent.com/30eeaea6-4b7d-44c1-91fe-dcd64764cad8/01064c3a-c12d-4895-a125-806e2c713259/sd_watermarked_preview.mp4';
const CSR_HOME_BACKGROUND_IMAGE = '';

export const metadata = pageMeta({
  title: 'Cybersecurity, Cloud & IT Services | Binary Global',
  description:
    'Binary Global secures enterprises with scalable IT, cloud, and cybersecurity solutions trusted for digital transformation and infrastructure resilience.',
  path: '/',
});

function IndustryIcon({ index }) {
  const sharedProps = {
    'aria-hidden': true,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.8,
    viewBox: '0 0 48 48',
  };

  switch (index) {
    case 0:
      return (
        <svg {...sharedProps}>
          <ellipse cx="20" cy="12" rx="11" ry="4" />
          <path d="M9 12v18c0 2.2 4.9 4 11 4 1.3 0 2.5-.1 3.7-.3M31 12v9" />
          <path d="M9 18c0 2.2 4.9 4 11 4M9 24c0 2.2 4.9 4 11 4" />
          <circle cx="33" cy="31" r="10" />
          <path d="M36 27h-5a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4h-5m3-10v12" />
        </svg>
      );
    case 1:
      return (
        <svg {...sharedProps}>
          <rect x="7" y="8" width="34" height="25" rx="2" />
          <path d="m19 17-4 4 4 4m10-8 4 4-4 4m-3-7-3 6M4 38h40" />
        </svg>
      );
    case 2:
      return (
        <svg {...sharedProps}>
          <path d="M6 39V22l11 5v-8l11 6v-8h14v22H6Z" />
          <path d="M28 17V9h8v8M12 32h5m5 0h5m5 0h5" />
        </svg>
      );
    case 3:
      return (
        <svg {...sharedProps}>
          <path d="M8 16h31v25H8zM8 16l5-8h31l-5 8M18 8l-5 8m16-8-5 8m16-8-5 8" />
          <path d="m21 24 9 5-9 5z" />
        </svg>
      );
    case 4:
      return (
        <svg {...sharedProps}>
          <path d="M7 39h34M11 39l4-22m-4 22h26M15 17l20-8 3 6-20 8" />
          <path d="m35 9 3 6m-20 8-2 16m9-19 2 19m-14-19 22 3" />
        </svg>
      );
    default:
      return (
        <svg {...sharedProps}>
          <circle cx="24" cy="14" r="6" />
          <circle cx="10" cy="20" r="4" />
          <circle cx="38" cy="20" r="4" />
          <path d="M12 39v-5a12 12 0 0 1 24 0v5H12Zm-8 0v-5a8 8 0 0 1 8-8m32 13v-5a8 8 0 0 0-8-8" />
        </svg>
      );
  }
}

export default function Home() {
  return (
    <div className="home-page">
      {/* HERO — source H1 and standfirst, verbatim. */}
      <Band tone="navy" className="home-banner">
        <HeroCarousel />
      </Band>

      <Band tone="white" id="solutions" className="home-solutions">
        <HomeSolutionExplorer />
      </Band>

      <Band tone="navy" className="home-why">
        <div className="home-section-heading">
          <div>
            <Eyebrow>Why Customers Choose Binary Global</Eyebrow>
            <h2>We Provide Technology Services with Innovative Strategies</h2>
            <p className="home-why-intro">With broad vision and a drive for success.</p>
          </div>
        </div>
        <div className="g3 home-why-grid">
          {WHY.map((c, index) => (
            <article
              className="home-why-card"
              key={c.title}
              style={c.image ? { '--why-card-image': `url("${c.image}")` } : undefined}
            >
              <span className="home-why-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="page" className="home-cases">
        <div className="home-section-heading home-centered-heading">
          <Eyebrow>Customer Stories</Eyebrow>
          <h2>Our clients&apos; success is our greatest achievement - read their stories here!</h2>
          <Link className="more" href="/customer-success">Explore All Customer Stories</Link>
        </div>
        <div className="g3 home-case-grid">
          {CASES.map((c) => <CaseStudyCard key={c.title} {...c} />)}
        </div>
      </Band>

      <Band tone="navy" className="home-industries">
        <div className="home-section-heading">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2>Every industry has its own rules. We already work inside yours.</h2>
            <Link className="more" href="/industries">Explore All Industries</Link>
          </div>
        </div>
        <div className="home-industries-layout">
          <svg
            className="home-industry-connectors"
            viewBox="0 0 1200 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M450 54 C493 54 494 97 526 97" />
            <path className="home-industry-connector-accent" d="M450 180 H488" />
            <path d="M450 306 C493 306 494 263 526 263" />
            <path d="M750 54 C707 54 706 97 674 97" />
            <path className="home-industry-connector-accent" d="M750 180 H712" />
            <path d="M750 306 C707 306 706 263 674 263" />
            <circle cx="526" cy="97" r="8" />
            <circle className="home-industry-connector-node-accent" cx="488" cy="180" r="8" />
            <circle cx="526" cy="263" r="8" />
            <circle cx="674" cy="97" r="8" />
            <circle className="home-industry-connector-node-accent" cx="712" cy="180" r="8" />
            <circle cx="674" cy="263" r="8" />
          </svg>
          <div className="ind">
            {INDUSTRIES.map((i, index) => (
              <Link href={i.href} key={i.href}>
                <div className="home-industry-icon"><IndustryIcon index={index} /></div>
                <div className="home-industry-copy">
                  <h3>{i.name}</h3>
                  <span className="home-industry-explore">Explore →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="home-industries-hub" aria-hidden="true">
            <video
              className="home-industries-hub-video"
              src={INDUSTRY_HUB_VIDEO_SRC || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/images/home-hero.jpg"
              tabIndex={-1}
            />
          </div>
        </div>
      </Band>

      <CsrInitiatives home sectionBackground={CSR_HOME_BACKGROUND_IMAGE} />

      <Band tone="navy" className="home-innovation">
        <div className="home-innovation-background" aria-hidden="true">
          <iframe
            className="home-innovation-video"
            src="https://www.youtube.com/embed/jJYh8FoRYHw?autoplay=1&mute=1&loop=1&playlist=jJYh8FoRYHw&controls=0&rel=0&playsinline=1"
            title="Binary Global innovation video"
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        <div className="home-innovation-card">
          <div className="home-innovation-copy">
            <Eyebrow>Innovate with Binary Global</Eyebrow>
            <h2>
              <span>Embrace Advanced Technology to Drive</span>
              <span>Business Transformation.</span>
            </h2>
            <p>Trust Our Expertise to Navigate the Evolving Landscape with Confidence and Success.</p>
          </div>
          <Link className="home-innovation-link" href="/about-us">
            <span>Discover Binary Global</span>
            <span className="home-innovation-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </Band>

    </div>
  );
}
