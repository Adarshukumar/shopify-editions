// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useRef, useState } from 'react';
import AmbientParticles from './AmbientParticles';

interface Stop {
  src: string;
  pos: string;
  srcMobile?: string;
  posMobile?: string;
  top: number;
  el: HTMLImageElement | null;
}

/**
 * One continuous fixed "camera" layer. Every painterly scene in the page is a
 * stop on a single unbroken move: as you scroll, the stage crossfades and slowly
 * drifts (Ken Burns) from one painting to the next, so scenes are always joined
 * — there are no hard cuts or seams anywhere in the journey.
 */
export default function BackgroundStage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stopsRef = useRef<Stop[]>([]);
  const imgsRef = useRef<(HTMLImageElement | null)[]>([]);
  const [, force] = useForce();

  useEffect(() => {
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-bg]'));
      const y = window.scrollY;
      stopsRef.current = els.map((el, i) => ({
        src: el.dataset.bg || '',
        pos: el.dataset.bgPos || 'center',
        srcMobile: el.dataset.bgMobile || undefined,
        posMobile: el.dataset.bgPosMobile || undefined,
        top: el.getBoundingClientRect().top + y,
        el: imgsRef.current[i] ?? null,
      }));
      force();
      update();
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const stops = stopsRef.current;
      if (!stops.length) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const band = vh * 0.6;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (let i = 0; i < stops.length; i++) {
        const img = stops[i].el;
        if (!img) continue;
        const nextTop = i + 1 < stops.length ? stops[i + 1].top : Infinity;
        const fadeIn = i === 0 ? 1 : clamp((y - (stops[i].top - band)) / (2 * band));
        const fadeOut = nextTop === Infinity ? 1 : clamp(1 - (y - (nextTop - band)) / (2 * band));
        const op = Math.min(fadeIn, fadeOut);
        const span = Math.max(1, nextTop - stops[i].top);
        const local = clamp((y - stops[i].top) / span);
        const scale = reduce ? 1.06 : 1.045 + 0.085 * local;
        img.style.opacity = op.toFixed(3);
        img.style.transform = `scale(${scale.toFixed(4)})`;
        img.style.display = op <= 0.001 ? 'none' : 'block';
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    const t = window.setTimeout(measure, 600);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      ro.disconnect();
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stops = stopsRef.current;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div ref={wrapRef} className="fixed inset-0 z-0 overflow-hidden bg-black" data-surface="dark" aria-hidden>
      {stops.map((s, i) => (
        <img
          key={s.src + i}
          ref={(el) => { imgsRef.current[i] = el; if (stopsRef.current[i]) stopsRef.current[i].el = el; }}
          src={isMobile && s.srcMobile ? s.srcMobile : s.src}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ objectPosition: (isMobile && s.posMobile) || s.pos, opacity: i === 0 ? 1 : 0 }}
        />
      ))}
      <div className="scene-vignette" />
      <AmbientParticles variant="dust" density={60} />
      <div className="grain" />
    </div>
  );
}

function clamp(v: number) { return Math.max(0, Math.min(1, v)); }

function useForce(): [number, () => void] {
  const [n, setN] = useState(0);
  return [n, () => setN((v) => v + 1)];
}