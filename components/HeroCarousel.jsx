'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    id: 'ICT Infrastructure',
    title: 'Transforming Your IT Landscape For The Future',
    lines: ['Transforming Your IT', 'Landscape For The Future'],
    paragraph:
      'Build the Backbone of Innovation with Our ICT Infrastructure Services. Ensure Seamless Connectivity and Optimized Performance.',
    action: 'Explore ICT Infrastructure',
    href: '/career',
  },
  {
    id: 'smart-infrastructure',
    title: 'Smart. Connected. Infrastructure',
    lines: ['Smart. Connected.', 'Infrastructure'],
    paragraph:
      'Unlock Cloud Potential with Our Smart Infrastructure. Accelerate Growth, Streamline Operations, and Stay Ahead of the Competition.',
    action: 'Explore Smart Infrastructure',
    href: '/solutions',
  },
  {
    id: 'cyber-defense',
    title: 'Protecting Your Digital World, One Byte At A Time.',
    lines: ['Protecting Your Digital', 'World, One Byte At A Time.'],
    paragraph:
      'Empower Your Organization with Robust Cyber Defense. Get Multi-Layered Protection, Threat Detection, and Rapid Response.',
    action: 'Explore Cyber Defense',
    href: '/solutions',
  },
   {
    id: 'Cloud & Applications',
    title: 'Scaling Your Business With Agile Cloud And Application Adoption',
    lines: ['Scaling Your Business With Agile Cloud', 'And Application Adoption'],
    paragraph:
      'Accelerate Digital Transformation with Our Cloud and Application Solutions. Empower Your Business with Agility, Scalability, and Innovation in the Cloud Era.',
    action: 'Explore Cloud & Applications',
    href: '/solutions',
  },
   {
    id: 'IT Managed Services',
    title: 'Empowering your business with reliable IT Managed Services',
    lines: ['Empowering your business with reliable IT', 'Managed Services'],
    paragraph:
      'Focus on Your Business While We Manage Your IT. Enjoy Reliable, Proactive Solutions for Optimal Performance, Security, and Uptime.',
    action: 'Explore IT Managed Services',
    href: '/solutions',
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SLIDES[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className="hero"
      role="region"
      aria-label="Featured content"
      aria-roledescription="carousel"
    >
      <div
        className="hero-copy"
        key={slide.id}
        role="group"
        aria-label={`${activeSlide + 1} of ${SLIDES.length}: ${slide.title}`}
        aria-roledescription="slide"
      >
        <h1>
          {slide.lines.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <p>{slide.paragraph}</p>
        <div className="cta-row">
          <Link className="btn btn-mag" href={slide.href}>{slide.action}</Link>
        </div>
      </div>
      <div className="hero-dots" role="group" aria-label="Choose a slide">
        {SLIDES.map((item, index) => (
          <button
            key={item.id}
            className={index === activeSlide ? 'hero-dot active' : 'hero-dot'}
            type="button"
            aria-label={`Show slide ${index + 1}: ${item.title}`}
            aria-pressed={index === activeSlide}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
