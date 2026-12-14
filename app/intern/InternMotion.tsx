'use client';

import { useEffect } from 'react';

/**
 * Scroll reveals for the intern page. Elements marked `data-reveal` that start below the
 * fold fade up as they enter the viewport; anything already on screen is left alone, so the
 * page reads normally without JavaScript or with reduced motion.
 */
export default function InternMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.intern');
    if (!root || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fold = window.innerHeight * 0.92;
    const waiting = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
      (el) => el.getBoundingClientRect().top > fold,
    );
    waiting.forEach((el) => el.classList.add('is-waiting'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('is-waiting');
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    waiting.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
