// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useMemo, useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import type { Chapter } from '../data/editions';
import { useApp, type DemoId } from '../lib/app-context';

/* deterministic torn-paper path — fibrous, irregular rip */
function tornPath(seed: number, w: number, h: number) {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; };
  const phase = rnd() * 6.28;
  const phase2 = rnd() * 6.28;
  let d = `M0 ${h} L0 ${(h * 0.5).toFixed(1)}`;
  let x = 0;
  while (x < w) {
    const step = 4 + rnd() * 11;
    x = Math.min(w, x + step);
    const envelope = 0.5 + 0.12 * Math.sin(x * 0.01 + phase) + 0.07 * Math.sin(x * 0.027 + phase2);
    let y = h * (envelope + (rnd() - 0.5) * 0.2);
    if (rnd() < 0.05) y = h * (0.26 + rnd() * 0.12);
    if (rnd() < 0.05) y = h * (0.62 + rnd() * 0.14);
    y = Math.max(h * 0.18, Math.min(h * 0.82, y));
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` L${w} ${h} Z`;
  return d;
}

export function TornEdge({ fill = 'var(--color-cream)', flip = false, className = '' }: { fill?: string; flip?: boolean; className?: string }) {
  const d = useMemo(() => tornPath(1234567, 1440, 90), []);
  return (
    <div
      className={`pointer-events-none ${flip ? 'rotate-180' : ''} ${className}`}
      style={{ filter: 'drop-shadow(0 -5px 9px rgba(0,0,0,0.3))' }}
      aria-hidden
    >
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[60px] w-full md:h-[86px]">
        <path d={d} fill="#ffffff" transform="translate(0,-4)" opacity="0.92" />
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}

export function Ornate({ text }: { text: string }) {
  return (
    <span>
      <span className="font-ornate pr-[0.05em] text-[1.5em] leading-none">{text[0]}</span>
      {text.slice(1)}
    </span>
  );
}

export function PlayButton({ onClick, className = '', label = 'Play video' }: { onClick: () => void; className?: string; label?: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`inline-flex h-9 w-12 items-center justify-center rounded-md bg-white/95 text-black shadow-lg transition-transform hover:scale-110 ${className}`}
    >
      <Play size={13} fill="currentColor" />
    </button>
  );
}

/* Foreground narrative layers. The painting itself lives on the single
   continuous BackgroundStage; these transparent layers only carry the pinned
   text and register their scroll range as a stop on the camera move. */

export function MainHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const fade = useTransform(scrollYProgress, [0.5, 0.92], [1, 0]);
  const subY = useTransform(scrollYProgress, [0, 1], ['0vh', '-14vh']);
  return (
    <section id="top" ref={ref} data-bg="/img/hero.jpg" data-bg-pos="center" data-bg-mobile="/img/hero-mobile.jpg" data-bg-pos-mobile="center 30%" className="relative z-[1] h-[138vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ opacity: fade, y: subY }} className="absolute bottom-14 left-1/2 w-full -translate-x-1/2 px-6 text-center text-white">
          <p className="scene-text-shadow font-serif italic text-[clamp(16px,2vw,22px)]">A new world of commerce. 150+ product updates.</p>
        </motion.div>
      </div>
    </section>
  );
}

export function ChapterHero({ chapter, demo, extra, tornTop = false, mobilePos }: { chapter: Chapter; demo?: DemoId; extra?: ReactNode; tornTop?: boolean; mobilePos?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const headY = useTransform(p, [0, 0.62], ['0vh', '-90vh']);
  const headOp = useTransform(p, [0.3, 0.52], [1, 0]);
  const tagY = useTransform(p, [0.34, 0.8], ['40vh', '0vh']);
  const tagOp = useTransform(p, [0.38, 0.62], [0, 1]);
  const { openDemo } = useApp();
  return (
    <div ref={ref} data-bg={chapter.image} data-bg-pos="center" data-bg-pos-mobile={mobilePos} className="relative z-[1] h-[178vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.h2
          style={{ y: headY, opacity: headOp }}
          className="giant scene-text-shadow absolute left-[5%] top-[54%] text-white lg:left-[22%]"
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 48, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {chapter.title}
          </motion.span>
        </motion.h2>
        <motion.div
          style={{ y: tagY, opacity: tagOp }}
          className="absolute left-[6%] top-[22%] max-w-[620px] pr-6 text-white lg:left-[24%]"
        >
          <p className="scene-text-shadow font-serif text-[clamp(24px,3.2vw,42px)] leading-[1.16]">
            <Ornate text={chapter.tagline} />
          </p>
          {demo && <PlayButton className="mt-9" onClick={() => openDemo(demo)} />}
          {extra}
        </motion.div>
      </div>
      {tornTop && <TornEdge flip className="absolute inset-x-0 top-0 z-20" />}
    </div>
  );
}

export function SceneBlock({
  image,
  children,
  height = '150vh',
  position = 'center',
  tornTop = false,
  mobilePos,
}: {
  image: string;
  children: ReactNode;
  height?: string;
  position?: string;
  overlay?: boolean;
  tornTop?: boolean;
  mobilePos?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentOp = useTransform(p, [0, 0.14, 0.86, 1], [0, 1, 1, 0]);
  const contentY = useTransform(p, [0, 0.14, 0.86, 1], ['6vh', '0vh', '0vh', '-6vh']);
  return (
    <div ref={ref} data-bg={image} data-bg-pos={position} data-bg-pos-mobile={mobilePos} className="relative z-[1]" style={{ height }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ opacity: contentOp, y: contentY }} className="absolute inset-0">
          {children}
        </motion.div>
      </div>
      {tornTop && <TornEdge flip className="absolute inset-x-0 top-0 z-20" />}
    </div>
  );
}