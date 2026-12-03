// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, List, Search, X } from 'lucide-react';
import { CHAPTERS, EDITIONS } from '../data/editions';
import { useApp } from '../lib/app-context';
import { EASE, EXIT_EASE } from '../lib/motion';

export function BagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path d="M5.6 7.6 18.4 6l1.5 14.1a1.2 1.2 0 0 1-1.1 1.3l-12.5.9a1.2 1.2 0 0 1-1.3-1.2L5.6 7.6Z" fill="currentColor" />
      <path d="M9 9.5V6.8a3 3 0 0 1 6 0v2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function useChromeState() {
  const [headerDark, setHeaderDark] = useState(true);
  const [navDark, setNavDark] = useState(true);
  const [active, setActive] = useState('sidekick');
  const [progress, setProgress] = useState(0);
  const [thumb, setThumb] = useState(12);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const navY = vh - 130;
      let hd = true, nd = true;
      document.querySelectorAll<HTMLElement>('[data-surface]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 30 && r.bottom > 30) hd = el.dataset.surface === 'dark';
        if (r.top <= navY && r.bottom > navY) nd = el.dataset.surface === 'dark';
      });
      let act = '';
      const mid = vh * 0.5;
      document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) act = el.dataset.chapter || '';
      });
      const docH = document.documentElement.scrollHeight;
      setHeaderDark(hd);
      setNavDark(nd);
      if (act) setActive(act);
      else if (window.scrollY < window.innerHeight) setActive('sidekick');
      setProgress(docH > vh ? window.scrollY / (docH - vh) : 0);
      setThumb(docH > vh ? Math.max(4, (vh / docH) * 100) : 100);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const t = window.setTimeout(update, 300);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { headerDark, navDark, active, progress, thumb };
}

export default function Chrome({ visible }: { visible: boolean }) {
  const { headerDark, navDark, active, progress, thumb } = useChromeState();
  const { openSearch, scrollTo } = useApp();
  const [editionsOpen, setEditionsOpen] = useState(false);
  const [contentsOpen, setContentsOpen] = useState(false);
  const editionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (editionsRef.current && !editionsRef.current.contains(e.target as Node)) setEditionsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setEditionsOpen(false); setContentsOpen(false); }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  const hc = headerDark ? 'text-white' : 'text-ink';
  const nc = navDark ? 'text-white' : 'text-ink';

  return (
    <>
    <div className={`transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* header */}
      <header className={`fixed inset-x-0 top-0 z-40 flex h-12 items-center gap-2.5 px-4 sm:gap-5 lg:px-6 transition-colors duration-300 ${hc}`}>
        <div className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b to-transparent transition-colors duration-300 ${headerDark ? 'from-black/40' : 'from-cream/80'}`} />
        <a href="https://www.shopify.com/editions" target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1.5">
          <BagIcon className="h-[15px] w-[15px]" />
          <span className="whitespace-nowrap text-[12px] font-bold tracking-tight">Shopify Editions</span>
          <span className="hidden sm:inline text-[12px] font-normal opacity-60">Winter &rsquo;26</span>
        </a>
        <div className="relative" ref={editionsRef}>
          <button
            onClick={() => setEditionsOpen((v) => !v)}
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold transition-colors ${editionsOpen ? (headerDark ? 'bg-white/15' : 'bg-black/10') : 'hover:bg-black/10'}`}
            aria-expanded={editionsOpen}
          >
            Editions <ChevronDown size={12} className={`transition-transform ${editionsOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {editionsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, scale: 0.96, filter: 'blur(4px)', transition: { duration: 0.18, ease: EXIT_EASE } }}
                transition={{ duration: 0.3, ease: EASE }}
                className="absolute left-0 top-[38px] w-60 rounded-xl bg-white p-1.5 text-ink shadow-2xl ring-1 ring-black/10"
              >
                {EDITIONS.map((ed) => (
                  <a
                    key={ed.name}
                    href={ed.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-black/5"
                  >
                    <span className="flex flex-col">
                      <span className="text-[10px] opacity-50">{ed.season}</span>
                      <span className="text-[13px] font-semibold leading-tight">{ed.name}</span>
                    </span>
                    {ed.current && <span className="h-1.5 w-1.5 rounded-full bg-violet" />}
                  </a>
                ))}
                <div className="mt-1 border-t border-black/10 pt-1">
                  <a href="https://www.shopify.com/editions" target="_blank" rel="noreferrer" className="block rounded-lg px-3 py-2 text-[12px] font-semibold hover:bg-black/5">
                    View all Editions
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={openSearch} className="flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold hover:bg-black/10 transition-colors">
          <span className="hidden sm:inline">Search</span> <Search size={12} strokeWidth={2.6} />
        </button>
        <div className="ml-auto flex items-center gap-4">
          <a href="https://www.shopify.com" target="_blank" rel="noreferrer" className="hidden md:inline text-[12px] font-medium opacity-90 hover:opacity-100">
            Shopify.com
          </a>
          <a
            href="https://www.shopify.com/free-trial"
            target="_blank"
            rel="noreferrer"
            className={`whitespace-nowrap rounded-full px-4 py-[7px] text-[12px] font-bold transition-all hover:scale-[1.04] ${headerDark ? 'bg-white text-black' : 'bg-ink text-white'}`}
          >
            Start for free
          </a>
        </div>
      </header>

      {/* legal footer */}
      <div className={`fixed bottom-4 left-6 z-30 hidden lg:block text-[9px] leading-[1.5] transition-colors duration-300 ${nc} opacity-80`}>
        <div>&copy; Shopify Inc</div>
        <a href="https://www.shopify.com/legal/terms" target="_blank" rel="noreferrer" className="block hover:underline">Terms of Service</a>
        <a href="https://www.shopify.com/legal/privacy" target="_blank" rel="noreferrer" className="block hover:underline">Privacy Policy</a>
      </div>

      {/* scroll progress */}
      <div className={`fixed right-[3px] top-0 z-40 h-full w-[3px] transition-colors duration-300 ${hc}`}>
        <div
          className="absolute w-full rounded-full bg-current opacity-40"
          style={{ height: `${thumb}%`, top: `${progress * (100 - thumb)}%` }}
        />
      </div>

      {/* mobile contents */}
      <button
        onClick={() => setContentsOpen(true)}
        className={`fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold shadow-xl lg:hidden ${headerDark ? 'bg-white text-black' : 'bg-ink text-white'}`}
      >
        <List size={13} /> Contents
      </button>
      <AnimatePresence>
        {contentsOpen && (
          <motion.div
            initial={{ opacity: 0, y: '5%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '5%', transition: { duration: 0.26, ease: EXIT_EASE } }}
            transition={{ duration: 0.42, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col bg-black p-6 text-white lg:hidden"
          >
            <div className="flex items-center justify-between pb-4">
              <span className="text-[13px] font-bold">The Ren<span className="font-serif italic">//</span>ssance Edition</span>
              <button onClick={() => setContentsOpen(false)} aria-label="Close contents" className="rounded-full bg-white/10 p-2"><X size={16} /></button>
            </div>
            <div className="flex-1 overflow-auto">
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => { setContentsOpen(false); setTimeout(() => scrollTo(ch.id), 60); }}
                  className="flex w-full items-baseline justify-between border-b border-white/10 py-3 text-left text-lg font-semibold"
                >
                  {ch.title}
                  <span className="font-serif text-[11px] opacity-50">{ch.numeral}</span>
                </button>
              ))}
            </div>
            <div className="pt-4 text-[10px] opacity-60">&copy; Shopify Inc &middot; Terms of Service &middot; Privacy Policy</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    {visible && (
      <>
        {/* fixed edition title — appears instantly so the intro can settle into it */}
        <div className={`fixed left-4 lg:left-6 top-[52px] z-30 hidden md:block text-[15px] font-bold leading-[1.18] tracking-tight transition-colors duration-300 ${hc}`}>
          The<br />
          Ren<span className="font-serif italic font-medium">//</span>ssance<br />
          Edition
        </div>
        <nav className={`fixed bottom-[64px] left-6 z-30 hidden w-[132px] lg:block transition-colors duration-300 ${nc}`} aria-label="Chapters">
          {CHAPTERS.map((ch) => {
            const isActive = active === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => scrollTo(ch.id)}
                className={`flex w-full items-baseline text-left text-[11px] font-semibold leading-[1.5] transition-opacity ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-85'}`}
              >
                <span className="whitespace-nowrap">{ch.title}</span>
                {isActive && <span className="leader" />}
                <span className="ml-auto w-6 text-right font-serif text-[8px] tracking-wide opacity-80">{ch.numeral}</span>
              </button>
            );
          })}
        </nav>
      </>
    )}
    </>
  );
}
