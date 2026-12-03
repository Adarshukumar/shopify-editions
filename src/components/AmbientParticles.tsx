// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useRef } from 'react';

interface Mote {
  x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number; seed: number;
}

/**
 * Ambient particle field for the painterly scenes — drifting dust motes and
 * twinkling stars. Runs only while the scene is on screen (IntersectionObserver)
 * and honours prefers-reduced-motion.
 */
export default function AmbientParticles({ variant = 'dust', density = 46, className = '' }: { variant?: 'dust' | 'stars'; density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    let motes: Mote[] = [];
    let raf = 0;
    let running = false;
    let visible = false;
    // cached glow sprites — far cheaper than per-mote shadowBlur
    const makeSprite = (inner: string, mid: string) => {
      const c = document.createElement('canvas');
      c.width = c.height = 24;
      const g2 = c.getContext('2d')!;
      const grad = g2.createRadialGradient(12, 12, 0, 12, 12, 12);
      grad.addColorStop(0, inner);
      grad.addColorStop(0.4, mid);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g2.fillStyle = grad;
      g2.fillRect(0, 0, 24, 24);
      return c;
    };
    const cool = makeSprite('rgba(255,255,255,0.95)', 'rgba(225,232,255,0.4)');
    const warm = makeSprite('rgba(255,240,205,0.95)', 'rgba(255,214,150,0.4)');

    const seed = () => {
      const count = window.innerWidth < 768 ? Math.round(density * 0.5) : density;
      motes = Array.from({ length: count }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: variant === 'stars' ? 0.5 + Math.random() * 1.3 : 0.6 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * (variant === 'stars' ? 0.02 : 0.16),
        vy: variant === 'stars' ? 0 : -(0.05 + Math.random() * 0.22),
        a: 0.12 + Math.random() * 0.5,
        tw: 0.6 + Math.random() * 2.4,
        seed: Math.random() * 100,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const start = () => {
      if (running) return;
      running = true;
      let last = performance.now();
      const loop = (now: number) => {
        if (!running) return;
        const dt = Math.min(40, now - last) / 16.7;
        last = now;
        const t = now / 1000;
        ctx.clearRect(0, 0, w, h);
        for (const m of motes) {
          m.x += m.vx * dt + Math.sin(t * 0.4 + m.seed) * 0.08;
          m.y += m.vy * dt;
          if (m.y < -6) { m.y = h + 6; m.x = Math.random() * w; }
          if (m.x < -6) m.x = w + 6;
          if (m.x > w + 6) m.x = -6;
          const twinkle = 0.5 + 0.5 * Math.sin(t * m.tw + m.seed * 3);
          const alpha = m.a * (variant === 'stars' ? twinkle : 0.45 + 0.55 * twinkle);
          const isWarm = variant === 'dust' && m.seed % 3 < 1;
          const s = m.r * (variant === 'stars' ? 5 : 6);
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.drawImage(isWarm ? warm : cool, m.x - s / 2, m.y - s / 2, s, s);
        }
        ctx.globalAlpha = 1;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [variant, density]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}