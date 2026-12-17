'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRACTICES } from '@/lib/content';

export default function HomeSolutionExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const practice = PRACTICES[activeIndex];

  return (
    <div className="home-solution-explorer">
      <div className="home-solution-top">
        <div>
          <Eyebrow>Our Solutions</Eyebrow>
          <h2>Elevate Your Business with Innovative IT System Integration by Binary Global.</h2>
        </div>
        <Link className="more arrow" href="/solutions">Explore all solutions</Link>
      </div>
      <nav className="home-solution-tabs" aria-label="Solution categories">
        {PRACTICES.map((item, index) => (
          <button
            key={item.n}
            type="button"
            className={index === activeIndex ? 'active' : ''}
            aria-pressed={index === activeIndex}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            {item.name}
          </button>
        ))}
      </nav>

      <section className="home-solution-detail" aria-live="polite">
        <div className="home-solution-heading">
          <span className="home-solution-count">{practice.n}</span>
          <div>
            <Eyebrow>Our Solutions</Eyebrow>
            <h3>{practice.name}</h3>
            <p>{practice.strap}</p>
          </div>
        </div>
        <div className="home-solution-cards">
          {practice.children.map((child, index) => (
            <Link className="home-service-card" href={child.href} key={`${child.href}-${child.label}`}>
              <span className="home-service-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="home-service-title">{child.label}</span>
              <span className="home-service-description">{child.desc}</span>
              <span className="home-service-link">Explore solution <span aria-hidden="true">→</span></span>
              {child.status === 404 && <span className="dead"> · 404 today</span>}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Eyebrow({ children }) {
  return <p className="eyebrow home-solution-eyebrow">{children}</p>;
}
