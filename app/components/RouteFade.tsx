'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Full-screen light that covers the jump between pages after the home-page warp
 * (HomeExperience dispatches `choe:warp`), then fades away on the new page.
 */
export default function RouteFade() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const pending = useRef(false);

  useEffect(() => {
    const el = ref.current!;
    let safety = 0;
    const onWarp = (e: Event) => {
      const { delay = 0, duration = 500 } = (e as CustomEvent<{ delay?: number; duration?: number }>).detail || {};
      pending.current = true;
      el.style.transition = `opacity ${duration}ms ease-in ${delay}ms, transform ${delay + duration}ms ease-in`;
      el.classList.add('on');
      window.clearTimeout(safety);
      safety = window.setTimeout(() => el.classList.remove('on'), delay + duration + 4000);
    };
    window.addEventListener('choe:warp', onWarp);
    return () => {
      window.removeEventListener('choe:warp', onWarp);
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const el = ref.current!;
    // the new page opens at the top (or at the link's #anchor), behind the light
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.transition = 'opacity 800ms ease-out, transform 800ms ease-out';
        el.classList.remove('on');
      }),
    );
  }, [pathname]);

  return <div ref={ref} className="route-fade" aria-hidden="true" />;
}
