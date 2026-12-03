// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS } from '../data/editions';

/* organic aperture blob — same angles for both keyframes so clip-path interpolates */
function blob(radius: (a: number) => number, n = 26) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = radius(a);
    pts.push(`${(50 + Math.cos(a) * r).toFixed(2)}% ${(50 + Math.sin(a) * r * 0.92).toFixed(2)}%`);
  }
  return `polygon(${pts.join(',')})`;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Intro({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  const doneRef = useRef(false);

  const shape = (a: number) => 0.62 * Math.sin(a * 3 + 1.7) + 0.3 * Math.sin(a * 5 + 0.4) + 0.16 * Math.sin(a * 7 + 2.2);
  const small = useMemo(() => blob((a) => 3.2 + 1.5 * shape(a)), []);
  const big = useMemo(() => blob((a) => 104 + 24 * shape(a)), []);

  /* exact fixed-chrome geometry so the centered text settles perfectly into place */
  const titleLeft = vp.w >= 1024 ? 24 : 16;
  const titleW = 92;
  const navW = 132;
  const navH = 198;
  const titleHold = { x: vp.w / 2 - titleLeft - titleW / 2, y: vp.h * 0.4 - 52 };
  const navHold = { x: vp.w / 2 - 24 - navW / 2, y: -0.44 * vp.h + 64 + navH / 2 };

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setLeaving(true);
      window.setTimeout(onDone, 1050);
    };
    (canvasRef.current as HTMLCanvasElement & { __finish?: () => void }).__finish = finish;
    const t1 = window.setTimeout(() => setPhase(1), 1150);
    const t2 = window.setTimeout(finish, 3100);
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth, h = window.innerHeight;
    const size = () => { canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const t = (now - start) / 1000;
      const draw = Math.min(1, t / 0.9);
      const fade = t > 2.6 ? Math.max(0, 1 - (t - 2.6) / 0.7) : 1;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = `rgba(255,255,255,${0.16 * fade})`;
      ctx.lineWidth = 1;
      const L = (x1: number, y1: number, x2: number, y2: number) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * draw, y1 + (y2 - y1) * draw); ctx.stroke(); };
      L(w * 0.41, 0, w * 0.41, h * 0.62);
      L(w * 0.59, 0, w * 0.59, h * 0.3);
      L(w * 0.59, h * 0.595, w, h * 0.595);
      L(0, h * 0.16, w * 0.3, h * 0.02);
      L(w * 0.7, h * 0.6, w * 0.7, h);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.47, h * 0.36, Math.PI * 0.15, Math.PI * (0.15 + 0.9 * draw));
      ctx.stroke();
      if (draw > 0.6) ctx.strokeRect(w * 0.655, h * 0.665, 26, 20);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onR = () => { w = window.innerWidth; h = window.innerHeight; size(); };
    window.addEventListener('resize', onR);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', onResize); window.removeEventListener('resize', onR); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => (canvasRef.current as (HTMLCanvasElement & { __finish?: () => void }) | null)?.__finish?.();
  const settle = { duration: 1.0, ease: EASE };

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden" onClick={skip} role="button" aria-label="Skip intro">
      {/* black bed + schematic lines fade away on exit */}
      <motion.div className="absolute inset-0 bg-black" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.8 }} />
      {/* hero iris-reveal through an organic expanding aperture */}
      <motion.div className="absolute inset-0" initial={{ clipPath: small }} animate={{ clipPath: big, opacity: leaving ? 0 : 1 }} transition={{ clipPath: { delay: 0.85, duration: 1.6, ease: EASE }, opacity: { duration: 0.8 } }}>
        <img src="/img/hero.jpg" alt="" className="h-full w-full object-cover" />
        <div className="scene-vignette" />
      </motion.div>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />
      {/* soft center glow while the index holds */}
      <motion.div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.14), transparent 65%)' }} animate={{ opacity: leaving ? 0 : phase === 1 ? 1 : 0.4, scale: leaving ? 1.4 : 1 }} transition={{ duration: 0.9 }} />

      {/* centered subtitle */}
      <motion.p
        className="absolute left-1/2 top-[76%] w-[240px] -translate-x-1/2 text-center font-serif text-[11px] leading-snug text-white/80"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: leaving ? 0 : phase === 1 ? 1 : 0, y: leaving ? -14 : 0 }}
        transition={{ duration: 0.5, delay: leaving ? 0 : 0.2 }}
      >
        A new world of commerce.<br />150+ product updates.
      </motion.p>

      {/* TITLE — holds center, then eases out and settles into the top-left chrome slot */}
      <motion.div
        className={`fixed left-4 lg:left-6 top-[52px] z-30 text-[15px] font-bold leading-[1.18] tracking-tight text-white`}
        initial={{ opacity: 0, x: titleHold.x, y: titleHold.y + 22 }}
        animate={leaving
          ? { opacity: vp.w >= 768 ? 1 : 0, x: 0, y: 0 }
          : { opacity: 1, x: titleHold.x, y: titleHold.y }}
        transition={leaving ? { x: settle, y: settle, opacity: { duration: 0.4 } } : { delay: 1.5, duration: 0.7, ease: EASE }}
      >
        The<br />
        <span className="relative inline-block h-[19px] w-[120px] align-top">
          <span className={`absolute inset-0 transition-opacity duration-500 ${phase === 0 ? 'opacity-100' : 'opacity-0'}`}><span className="font-serif italic font-medium">///</span></span>
          <span className={`absolute inset-0 transition-opacity duration-500 ${phase === 1 ? 'opacity-100' : 'opacity-0'}`}>Ren<span className="font-serif italic font-medium">//</span>ssance</span>
        </span>
        <br />Edition
      </motion.div>

      {/* NAV — holds center, then eases out and settles into the bottom-left chrome slot */}
      <motion.nav
        className="fixed bottom-[64px] left-6 z-30 w-[132px] text-white"
        initial={{ opacity: 0, x: navHold.x, y: navHold.y + 22 }}
        animate={leaving
          ? { opacity: vp.w >= 1024 ? 1 : 0, x: 0, y: 0 }
          : { opacity: 1, x: navHold.x, y: navHold.y }}
        transition={leaving ? { x: settle, y: settle, opacity: { duration: 0.4 } } : { delay: 1.65, duration: 0.7, ease: EASE }}
        aria-label="Chapters"
      >
        {CHAPTERS.map((c, i) => (
          <div key={c.id} className={`flex w-full items-baseline text-left text-[11px] font-semibold leading-[1.5] ${i === 0 ? 'opacity-100' : 'opacity-50'}`}>
            <span className="whitespace-nowrap">{c.title}</span>
            {i === 0 && <span className="leader" />}
            <span className="ml-auto w-6 text-right font-serif text-[8px] tracking-wide opacity-80">{c.numeral}</span>
          </div>
        ))}
      </motion.nav>

      <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-white/40" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.4 }}>
        Click to enter
      </motion.div>
    </div>
  );
}