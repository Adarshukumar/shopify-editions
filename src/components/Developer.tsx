/**
 * Developer credit + Developer Info page.
 * Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
 * © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
 */
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Code2, Github, Globe, Layers, Palette, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../lib/app-context';
import { EASE } from '../lib/motion';

const OWNER = {
  name: 'Adarsh Kumar',
  role: 'Full-Stack Developer',
  portfolio: 'https://adarshu.vercel.app/',
  github: 'https://github.com/adarshukumar',
};

/* Single bottom-of-page contribution strip (the only on-page credit). */
export function ContributionStrip() {
  const { openDeveloper } = useApp();
  return (
    <div className="mx-auto mt-16 max-w-[640px] border-t border-ink/10 pt-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink transition-transform duration-300 hover:scale-110 hover:rotate-3">
          <img src="/brand/adarsh-logo.png" alt="Adarsh Kumar logo" className="h-5 w-5" />
        </span>
        <div className="text-left">
          <div className="text-[13px] font-bold tracking-tight">Contributions &amp; credit</div>
          <div className="text-[11px] opacity-60">Designed &amp; built by {OWNER.name} · {OWNER.role}</div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] font-bold">
        <a href={OWNER.portfolio} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-brand transition-all hover:gap-2 hover:underline">
          Portfolio <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a href={OWNER.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-brand transition-all hover:gap-2 hover:underline">
          GitHub <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <button onClick={openDeveloper} className="group inline-flex items-center gap-1 text-brand transition-all hover:gap-2 hover:underline">
          Developer info <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
      <p className="mt-4 text-[10px] leading-relaxed opacity-55">
        &copy; 2026 {OWNER.name}. All rights reserved. This project is the intellectual property of {OWNER.name}.
        Copying, redistributing, or recreating it without permission is not allowed.
      </p>
      <p className="mt-1 text-[10px] opacity-45">Independent design study; not affiliated with Shopify.</p>
    </div>
  );
}

const STACK = [
  { icon: Code2, name: 'React 19 + TypeScript', desc: 'Component architecture & type-safe data catalogue.' },
  { icon: Zap, name: 'Lenis + Framer Motion', desc: 'Inertial scroll, eased glides, unified open/close motion.' },
  { icon: Layers, name: 'Continuous camera stage', desc: 'One fixed layer crossfading every painterly scene.' },
  { icon: Palette, name: 'Tailwind CSS v4', desc: 'Renaissance cream theme + brand accent tokens.' },
  { icon: Sparkles, name: 'Canvas particles', desc: 'Sprite-glow dust/stars, observer-gated for performance.' },
  { icon: Globe, name: 'Vite build', desc: 'Optimized assets, responsive mobile/tablet/desktop.' },
];

/* Dedicated developer info page (full-screen, scrollable). */
export function DeveloperInfoPage({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24, transition: { duration: 0.25 } }}
      transition={{ duration: 0.45, ease: EASE }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-cream text-ink"
    >
      <div className="mx-auto max-w-[860px] px-5 py-10 md:px-10">
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-[12px] font-bold shadow-sm transition-all hover:-translate-x-0.5 hover:bg-ink hover:text-white"
        >
          <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" /> Back to experience
        </button>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink shadow-lg transition-transform duration-300 hover:scale-105 hover:rotate-3">
            <img src="/brand/adarsh-logo.png" alt="Adarsh Kumar logo" className="h-9 w-9" />
          </span>
          <div>
            <h1 className="text-[30px] font-bold tracking-tight">{OWNER.name}</h1>
            <p className="text-[13px] opacity-60">{OWNER.role} · owner &amp; maintainer of this codebase</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-[12px] font-bold">
          <a href={OWNER.portfolio} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-white transition-all hover:scale-105 hover:bg-brand">
            <Globe size={13} /> Portfolio <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href={OWNER.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-white px-4 py-2 transition-all hover:scale-105 hover:bg-ink hover:text-white">
            <Github size={13} /> github.com/adarshukumar <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <p className="mt-6 max-w-[640px] font-serif text-[17px] leading-relaxed opacity-80">
          This experience — the continuous camera, torn-paper panels, organic opening and the full
          12-chapter catalogue — was designed and engineered by {OWNER.name} as an independent
          design study. All source code, generated artwork and motion design in this repository
          are his intellectual property.
        </p>

        <h2 className="mt-10 text-[12px] font-bold uppercase tracking-[0.2em] opacity-50">Tech stack</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map((s) => (
            <motion.div
              key={s.name}
              whileHover={{ y: -5, transition: { duration: 0.25, ease: EASE } }}
              className="rounded-xl border border-ink/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
            >
              <s.icon size={16} className="text-brand" />
              <div className="mt-2 text-[13px] font-bold">{s.name}</div>
              <div className="mt-1 text-[11px] leading-relaxed opacity-60">{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <h2 className="mt-10 text-[12px] font-bold uppercase tracking-[0.2em] opacity-50">Contributions &amp; license</h2>
        <div className="mt-4 rounded-xl border border-ink/10 bg-white p-5 text-[12px] leading-relaxed opacity-80">
          <p>All contribution credit goes to <a href={OWNER.github} target="_blank" rel="noreferrer" className="font-bold text-brand hover:underline">github.com/adarshukumar</a>. See CONTRIBUTING.md.</p>
          <p className="mt-2">&copy; 2026 {OWNER.name}. All rights reserved. This project is the intellectual property of {OWNER.name}. Copying, redistributing, or recreating it without permission is not allowed.</p>
          <p className="mt-2 opacity-70">Independent design study of the Shopify Editions experience; not affiliated with or endorsed by Shopify Inc.</p>
        </div>

        <div className="mt-10 pb-6 text-center text-[10px] opacity-50">&copy; 2026 {OWNER.name}. All rights reserved.</div>
      </div>
    </motion.div>
  );
}