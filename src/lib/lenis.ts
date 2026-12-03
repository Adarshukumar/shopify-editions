// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId = 0;

export function initLenis(): Lenis {
  if (lenis) return lenis;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  lenis = new Lenis({
    lerp: reduce ? 1 : 0.1,
    wheelMultiplier: 1,
    smoothWheel: !reduce,
    syncTouch: false,
    touchMultiplier: 1.4,
    autoResize: true,
    gestureOrientation: 'vertical',
  });
  const raf = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function stopLenis() {
  lenis?.stop();
}

export function startLenis() {
  lenis?.start();
}

/* distance-aware eased glide: short hops snap, long journeys flow */
export function lenisScrollTo(target: string | number | HTMLElement, offset = 0, onComplete?: () => void) {
  const el = typeof target === 'string' ? document.getElementById(target) : target instanceof HTMLElement ? target : null;
  const dest = typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
  const dist = Math.abs(dest - window.scrollY);
  const duration = Math.min(1.9, Math.max(0.7, 0.55 + dist / 2600));
  const easing = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  if (lenis) {
    lenis.scrollTo(target, { offset, duration, easing, onComplete });
  } else {
    window.scrollTo({ top: dest, behavior: 'smooth' });
    onComplete?.();
  }
}

export function destroyLenis() {
  cancelAnimationFrame(rafId);
  lenis?.destroy();
  lenis = null;
}