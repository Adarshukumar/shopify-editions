// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { CHAPTERS, SEARCH_INDEX, TOTAL_UPDATES, type SearchItem } from '../data/editions';
import { useApp } from '../lib/app-context';
import { EASE, EXIT_EASE } from '../lib/motion';

const POPULAR = ['Pulse', 'Rollouts', 'POS Hub', 'Tinker', 'SimGym', 'MCP', 'Shop Pay', 'Balance'];

function highlight(text: string, q: string) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-brand/15 text-inherit">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { scrollTo } = useApp();
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const tokens = query.split(/\s+/);
    return SEARCH_INDEX.filter((it) => {
      const hay = `${it.label} ${it.desc} ${it.chapterTitle}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    }).slice(0, 40);
  }, [q]);

  const grouped = useMemo(() => {
    const map = new Map<string, SearchItem[]>();
    for (const r of results) {
      const arr = map.get(r.chapter) ?? [];
      arr.push(r);
      map.set(r.chapter, arr);
    }
    return CHAPTERS.filter((c) => map.has(c.id)).map((c) => ({ chapter: c, items: map.get(c.id)! }));
  }, [results]);

  const flat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  const go = (item: SearchItem) => {
    onClose();
    setTimeout(() => scrollTo(item.anchor, true), 80);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (!flat.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => (i + 1) % flat.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => (i - 1 + flat.length) % flat.length); }
    if (e.key === 'Enter') { e.preventDefault(); go(flat[Math.min(idx, flat.length - 1)]); }
  };

  useEffect(() => {
    const el = listRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  if (!open) return null;

  let running = -1;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.22 } }}
      transition={{ duration: 0.28, ease: EASE }}
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: -18, scale: 0.97, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -14, scale: 0.98, filter: 'blur(4px)', transition: { duration: 0.2, ease: EXIT_EASE } }}
        transition={{ duration: 0.34, ease: EASE }}
        className="mx-auto mt-[10vh] w-[min(660px,92vw)] overflow-hidden rounded-2xl bg-white text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3.5">
          <Search size={16} className="opacity-50" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setIdx(0); }}
            placeholder={`Search ${TOTAL_UPDATES}+ product updates`}
            className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-black/35"
          />
          <button onClick={onClose} className="rounded-md bg-black/5 px-2 py-1 text-[10px] font-bold opacity-60 hover:opacity-100">ESC</button>
        </div>

        <div ref={listRef} className="max-h-[56vh] overflow-auto p-2">
          {!q.trim() && (
            <div className="p-3">
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-45">Browse chapters</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { onClose(); setTimeout(() => scrollTo(c.id), 80); }}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-[12px] font-semibold hover:bg-black/5"
                  >
                    <span className="mr-1.5 font-serif text-[10px] opacity-50">{c.numeral}</span>{c.title}
                  </button>
                ))}
              </div>
              <div className="mt-5 text-[10px] font-bold uppercase tracking-[0.14em] opacity-45">Popular searches</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {POPULAR.map((p) => (
                  <button key={p} onClick={() => { setQ(p); setIdx(0); inputRef.current?.focus(); }} className="rounded-full bg-black/5 px-3 py-1.5 text-[12px] font-medium hover:bg-black/10">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {q.trim() && !results.length && (
            <div className="p-8 text-center">
              <div className="font-serif text-xl">No results for &ldquo;{q}&rdquo;</div>
              <div className="mt-1 text-[12px] opacity-55">Try &ldquo;Pulse&rdquo;, &ldquo;Rollouts&rdquo;, &ldquo;POS&rdquo;, or &ldquo;Tinker&rdquo;.</div>
            </div>
          )}

          {grouped.map((g) => (
            <div key={g.chapter.id} className="mb-1">
              <div className="sticky top-0 z-10 bg-white/95 px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] opacity-45 backdrop-blur">
                {g.chapter.numeral} &middot; {g.chapter.title}
              </div>
              {g.items.map((item) => {
                running += 1;
                const activeRow = running === idx;
                return (
                  <button
                    key={item.id}
                    data-active={activeRow}
                    onMouseEnter={() => setIdx(flat.indexOf(item))}
                    onClick={() => go(item)}
                    className={`block w-full rounded-lg px-3 py-2 text-left transition-colors ${activeRow ? 'bg-violet/10' : 'hover:bg-black/5'}`}
                  >
                    <div className="text-[13px] font-semibold leading-snug">{highlight(item.label, q.trim())}</div>
                    <div className="mt-0.5 line-clamp-1 text-[11px] opacity-55">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-black/10 px-4 py-2 text-[10px] opacity-50">
          <span><b>&uarr;&darr;</b> navigate</span>
          <span><b>&crarr;</b> jump to update</span>
          <span className="ml-auto">{results.length ? `${results.length} results` : `${TOTAL_UPDATES}+ updates indexed`}</span>
          <X size={11} className="hidden" />
        </div>
      </motion.div>
    </motion.div>
  );
}
