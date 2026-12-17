'use client';

import { useEffect } from 'react';

export default function ScrollHeaderState() {
  useEffect(() => {
    const header = document.querySelector('.hdr');
    if (!header) return;

    const updateScrollState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return null;
}
