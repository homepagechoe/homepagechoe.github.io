'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import type { MofScene } from './mof-scene';

// Scroll distances, in viewport heights: the dive into the crystal, then the flight per screen.
const DIVE_SCREENS = 1;
const CELLS_PER_SCREEN = 2.6;
const CELL = 4; // scene units per cell (A in mof-scene.ts)
const WARP_MS = 1150;

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Home page wrapper: a fixed 3D framework behind the content (see mof-scene.ts), driven by
 * scroll and pointer, plus a "warp" down the channel when a link to another page is clicked.
 * Without WebGL, or with reduced motion requested, a still of the cover art is shown instead.
 */
export default function HomeExperience({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const root = rootRef.current!;
    const stage = stageRef.current!;
    root.classList.add('js');

    // text reveals
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    root.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    // chapter indicator
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
    const hud = root.querySelector<HTMLElement>('.hud');
    const hudIndex = root.querySelector<HTMLElement>('.hud-index');
    const hudLabel = root.querySelector<HTMLElement>('.hud-label');
    const hudBar = root.querySelector<HTMLElement>('.hud-bar i');
    const updateHud = () => {
      const mid = window.innerHeight * 0.55;
      let idx = '00';
      let label = 'Framework';
      for (const c of chapters) {
        if (c.getBoundingClientRect().top < mid) {
          idx = c.dataset.chapter || idx;
          label = c.dataset.label || label;
        }
      }
      if (hudIndex && hudIndex.textContent !== idx) hudIndex.textContent = idx;
      if (hudLabel && hudLabel.textContent !== label) hudLabel.textContent = label;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const frac = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (hudBar) hudBar.style.transform = `scaleY(${frac})`;
      hud?.classList.toggle('off', frac > 0.96);
    };
    updateHud();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !webglAvailable()) {
      root.dataset.stage = 'static';
      window.addEventListener('scroll', updateHud, { passive: true });
      return () => {
        io.disconnect();
        window.removeEventListener('scroll', updateHud);
      };
    }

    let scene: MofScene | null = null;
    let disposed = false;
    let warping = false;

    const onScroll = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const dive = y / (vh * DIVE_SCREENS);
      const flight = (Math.max(0, y - vh * DIVE_SCREENS) / vh) * CELLS_PER_SCREEN * CELL;
      scene?.setTarget(dive, flight);
      updateHud();
    };
    const onResize = () => {
      scene?.resize();
      onScroll();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };

    // Links to other pages: fly down the channel first, then navigate.
    const onClick = (e: MouseEvent) => {
      if (!scene || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || !a.href || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) {
        if (!url.hash) {
          e.preventDefault();
          e.stopPropagation();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (warping) return;
      warping = true;
      window.dispatchEvent(new CustomEvent('choe:warp', { detail: { delay: WARP_MS * 0.58, duration: WARP_MS * 0.42 } }));
      scene.warp(WARP_MS).then(() => router.push(url.pathname + url.search + url.hash, { scroll: false }));
    };

    const quality = window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4 ? 'low' : 'high';
    import('./mof-scene')
      .then(({ createMofScene }) => {
        if (disposed) return;
        scene = createMofScene(stage, {
          quality,
          intro: window.scrollY < 40,
          onReady: () => {
            root.dataset.stage = 'live';
          },
        });
        onScroll();
      })
      .catch(() => {
        root.dataset.stage = 'static';
      });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('click', onClick, true);
    return () => {
      disposed = true;
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('click', onClick, true);
      scene?.dispose();
    };
  }, [router]);

  return (
    <div ref={rootRef} className="home3d" data-stage="loading">
      <div className="mof-stage" aria-hidden="true">
        <div className="mof-poster" />
        <div ref={stageRef} className="mof-canvas" />
        <div className="mof-vignette" />
      </div>
      <div className="hud" aria-hidden="true">
        <span className="hud-index">00</span>
        <span className="hud-bar">
          <i />
        </span>
        <span className="hud-label">Framework</span>
      </div>
      <div className="home3d-content">{children}</div>
    </div>
  );
}
