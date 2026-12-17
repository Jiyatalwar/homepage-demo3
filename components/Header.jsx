import Link from 'next/link';
import { NAV } from '@/lib/nav';
import WhatWeDoMenu from '@/components/navigation/WhatWeDoMenu';
import HowWeDeliverMenu from '@/components/navigation/HowWeDeliverMenu';
import WhoWeAreMenu from '@/components/navigation/WhoWeAreMenu';
import ResourcesMenu from '@/components/navigation/ResourcesMenu';
import ScrollHeaderState from '@/components/ScrollHeaderState';

const MENU_COMPONENTS = {
  whatWeDo: WhatWeDoMenu,
  howWeDeliver: HowWeDeliverMenu,
  whoWeAre: WhoWeAreMenu,
  resources: ResourcesMenu,
};

export default function Header() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollHeaderState />
      <header className="hdr">
        <div className="wrap hdr-in">
          <Link className="logo" href="/" aria-label="Binary Global home">
            <img src="/binary-logo/Binary-Logo-White.png" alt="Binary Global" />
          </Link>

          <nav className="nav" aria-label="Main">
            <ul>
              {NAV.map((item) => {
                const Menu = item.menu ? MENU_COMPONENTS[item.menu] : null;
                return (
                  <li key={item.href} className={Menu ? 'has-mega' : undefined}>
                    <Link href={item.href}>{item.label}</Link>
                    {Menu && <div className="mega"><Menu /></div>}
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link className="hdr-search" href="/blogs" aria-label="Browse resources">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </Link>

          <Link className="btn btn-mag hdr-cta" href="/contact-us">Contact Us</Link>

          {/* Native disclosure: works without JavaScript and keeps every link in the markup. */}
          <details className="mnav">
            <summary aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="mnav-p">
              {NAV.map((item) => {
                const Menu = item.menu ? MENU_COMPONENTS[item.menu] : null;
                return Menu ? (
                  <details key={item.href}>
                    <summary>{item.label}</summary>
                    <Menu mobile />
                  </details>
                ) : (
                  <ul className="mnav-l" key={item.href}>
                    <li><Link href={item.href}>{item.label}</Link></li>
                  </ul>
                );
              })}
              <Link className="btn btn-mag" href="/contact-us">Contact Us</Link>
              <a className="gptw-badge gptw-badge-mobile"
                 href="https://www.greatplacetowork.in/great/company/binary-global-limited"
                 target="_blank" rel="noreferrer">
                <img src="/images/gptw-certified.png" alt="Great Place to Work Certified" />
              </a>
            </div>
          </details>

          <a className="gptw-badge" href="https://www.greatplacetowork.in/great/company/binary-global-limited"
             target="_blank" rel="noreferrer">
            <img src="/images/gptw-certified.png" alt="Great Place to Work Certified" />
          </a>
        </div>
      </header>
    </>
  );
}
