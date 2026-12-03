// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import type { ReactNode } from 'react';
import { motion, type MotionProps } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { IMPROVEMENTS, LINK_HREF, LINK_TEXT, type Feature, type LinkKind } from '../data/editions';
import { useApp } from '../lib/app-context';
import { Ornate, TornEdge } from './Scene';

const reveal: MotionProps = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px 0px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

export function Cream({ children, torn = true, className = '', id }: { children: ReactNode; torn?: boolean; className?: string; id?: string }) {
  return (
    <div data-surface="light" className={`relative z-[2] ${className}`} id={id}>
      {torn && <TornEdge className="relative z-10 -mt-[59px] md:-mt-[85px]" />}
      <div className="relative bg-cream px-5 pb-20 pt-8 text-ink md:px-10 md:pt-12 lg:pl-[23%] lg:pr-[7%]">
        {children}
      </div>
    </div>
  );
}

export function OrnateHeading({ text, className = '' }: { text: string; className?: string }) {
  return (
    <motion.h3 {...reveal} className={`font-serif text-[clamp(34px,4.4vw,56px)] leading-[1.05] tracking-tight ${className}`}>
      <Ornate text={text} />
    </motion.h3>
  );
}

export function Chip({ kind, feature, dark = false, className = '' }: { kind: LinkKind; feature: string; dark?: boolean; className?: string }) {
  const { openNotify } = useApp();
  const cls = `inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 md:px-2 md:py-[3px] text-[10px] font-bold shadow-sm ring-1 transition-colors ${
    dark ? 'bg-white text-ink ring-black/10 hover:bg-ink hover:text-white' : 'bg-white text-ink ring-black/10 hover:bg-ink hover:text-white'
  } ${className}`;
  if (kind === 'notify') {
    return (
      <button onClick={() => openNotify(feature)} className={cls}>
        {LINK_TEXT[kind]} <Plus size={9} strokeWidth={3} />
      </button>
    );
  }
  return (
    <a href={LINK_HREF[kind]} target="_blank" rel="noreferrer" className={cls}>
      {LINK_TEXT[kind]} <ArrowUpRight size={9} strokeWidth={3} />
    </a>
  );
}

export function FeatureCopy({ f, dark = false, big = false, className = '' }: { f: Feature; dark?: boolean; big?: boolean; className?: string }) {
  return (
    <motion.div {...reveal} id={`f-${f.id}`} className={`scroll-mt-24 ${className}`}>
      <h4 className={`font-bold tracking-tight ${big ? 'text-[clamp(22px,2.6vw,32px)] leading-[1.1]' : 'text-[13px]'} ${dark ? 'text-white' : 'text-ink'}`}>
        {f.label}
      </h4>
      <p className={`mt-2 max-w-[560px] font-serif leading-[1.3] ${big ? 'text-[clamp(17px,1.7vw,22px)]' : 'text-[20px]'} ${dark ? 'text-white/85' : 'text-ink'}`}>
        {f.desc}
      </p>
      {f.link && <Chip kind={f.link} feature={f.label} dark={dark} className="mt-3" />}
    </motion.div>
  );
}

export function FeatureBlock({ f, visual, split = false, big = false, dark = false, className = '' }: { f: Feature; visual?: ReactNode; split?: boolean; big?: boolean; dark?: boolean; className?: string }) {
  if (split) {
    return (
      <div className={`grid items-center gap-10 lg:grid-cols-[minmax(280px,5fr)_7fr] ${className}`}>
        <FeatureCopy f={f} dark={dark} big={big} />
        <div className="min-w-0 overflow-hidden">{visual}</div>
      </div>
    );
  }
  return (
    <div className={className}>
      <FeatureCopy f={f} dark={dark} big={big} />
      {visual && <div className="mt-10 min-w-0 overflow-hidden">{visual}</div>}
    </div>
  );
}

export function Card({ visual, f, ratio = 'aspect-[4/3]' }: { visual: ReactNode; f: Feature; ratio?: string }) {
  return (
    <motion.div
      {...reveal}
      whileHover={{ y: -5, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
      id={`f-${f.id}`}
      className="scroll-mt-24"
    >
      <div className={`relative overflow-hidden rounded-[4px] shadow-sm transition-shadow duration-300 hover:shadow-xl ${ratio}`}>{visual}</div>
      <h4 className="mt-3 text-[13px] font-bold leading-snug">{f.label}</h4>
      <p className="mt-1 text-[12px] leading-[1.55] text-ink-soft">{f.desc}</p>
      {f.link && <Chip kind={f.link} feature={f.label} className="mt-2" />}
    </motion.div>
  );
}

export function CardGrid({ cols = 2, children, className = '' }: { cols?: 2 | 3; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-6 ${cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'} ${className}`}>
      {children}
    </div>
  );
}

export function Improvements({ chapter, className = '', dark = false }: { chapter: string; className?: string; dark?: boolean }) {
  const items = IMPROVEMENTS[chapter] ?? [];
  if (!items.length) return null;
  return (
    <motion.div {...reveal} id={`imp-${chapter}`} className={`scroll-mt-24 rounded-lg p-6 md:p-9 ${dark ? 'bg-white/[0.05] text-white' : 'bg-cream-deep/70'} ${className}`}>
      <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
        {items.map((it) => (
          <div key={it.label} className={`-mx-2 grid grid-cols-[136px_1fr] gap-4 rounded-md px-2 py-1 transition-colors duration-200 ${dark ? 'hover:bg-white/[0.06]' : 'hover:bg-black/[0.04]'}`}>
            <div className="text-[12px] font-bold leading-snug">{it.label}</div>
            <div className={`text-[12px] leading-[1.55] ${dark ? 'text-white/55' : 'text-ink-soft'}`}>{it.desc}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function BackToNav({ dark = false }: { dark?: boolean }) {
  const { scrollTo } = useApp();
  return (
    <button
      onClick={() => scrollTo('top')}
      className={`mt-16 text-[11px] font-semibold underline underline-offset-2 transition-opacity ${dark ? 'text-white' : 'text-ink'} opacity-50 hover:opacity-100`}
    >
      Back to navigation
    </button>
  );
}
