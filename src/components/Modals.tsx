// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Pause, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import type { DemoId } from '../lib/app-context';
import { EASE, panelIn, panelOut, panelSettled, panelTransition } from '../lib/motion';

/* ------------------------------------------------------------------ */
/* timeline engine                                                     */
/* ------------------------------------------------------------------ */

function useTimeline(duration: number) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((p) => (p + dt) % duration);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration]);
  return { t, setT, playing, setPlaying };
}

function Typing({ text, t, from, to, className }: { text: string; t: number; from: number; to: number; className?: string }) {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)));
  const n = Math.round(text.length * k);
  if (t < from) return null;
  return <span className={`${className ?? ''} ${k < 1 ? 'caret' : ''}`}>{text.slice(0, n)}</span>;
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[75%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5 text-[13px] leading-snug text-white">{children}</div>
    </div>
  );
}

function BotLabel({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
      <Sparkles size={11} className="text-violet-bright" /> {name}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* demos                                                               */
/* ------------------------------------------------------------------ */

function SidekickDemo({ t, prompt }: { t: number; prompt?: string }) {
  const userText = prompt ?? "Analyze my store's performance for the last 30 days.";
  const bars = [34, 48, 40, 62, 55, 70, 64, 82, 74, 90, 84, 100];
  return (
    <div className="flex h-full flex-col justify-end gap-3 p-6">
      <UserBubble><Typing text={userText} t={t} from={0.4} to={2.2} /></UserBubble>
      {t > 2.4 && t < 3.4 && (
        <div className="flex items-center gap-2 text-[12px] text-white/50">
          <span className="orb-pulse inline-block h-2 w-2 rounded-full bg-violet-bright" /> Sidekick is thinking&hellip;
        </div>
      )}
      {t >= 3.4 && (
        <div className="rise-in max-w-[420px]">
          <BotLabel name="Sidekick Pulse" />
          <div className="mt-2 rounded-xl bg-white p-4 text-ink shadow-2xl">
            <div className="text-[13px] font-bold">Monthly snapshot &mdash; strong momentum</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[['Total sales', '$189,657.98', '+1%'], ['Orders', '1,204', '+4%'], ['Avg. order', '$157.50', '+2%']].map(([l, v, d]) => (
                <div key={l} className="rounded-lg bg-black/[0.04] p-2">
                  <div className="text-[9px] opacity-55">{l}</div>
                  <div className="text-[12px] font-bold">{v}</div>
                  <div className="text-[9px] font-bold text-emerald-600">&#8599; {d}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-14 items-end gap-1">
              {bars.map((b, i) => (
                <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-violet to-fuchsia-400 transition-all duration-500" style={{ height: `${t > 3.8 + i * 0.06 ? b : 4}%` }} />
              ))}
            </div>
            {t > 5.2 && (
              <div className="rise-in mt-3 flex items-start gap-2 rounded-lg bg-violet/10 p-2.5 text-[11px] leading-snug">
                <Sparkles size={12} className="mt-0.5 shrink-0 text-violet" />
                <span><b>Next step:</b> A/B test a free shipping threshold at $175 to lift average order value.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function AgenticDemo({ t }: { t: number }) {
  return (
    <div className="flex h-full flex-col justify-end gap-3 p-6">
      <UserBubble><Typing text="Find me a beginner skateboard deck under $80." t={t} from={0.4} to={2} /></UserBubble>
      {t >= 2.6 && (
        <div className="rise-in max-w-[460px]">
          <BotLabel name="Shopping in AI chat" />
          <p className="mt-2 text-[13px] leading-snug text-white/85">Here are two great options from Shopify merchants, ready to buy right here:</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[['Clementine Skateboard Deck', '$65.00', ''], ['Freedom Skateboard Deck', '$80.00', 'hue-rotate-[130deg]']].map(([name, price, filter], i) => (
              <div key={name} className="rise-in rounded-xl bg-white p-3 text-ink shadow-xl" style={{ animationDelay: `${i * 0.25}s` }}>
                <div className="flex h-24 items-center justify-center rounded-lg bg-cream">
                  <img src="/img/deck.webp" alt={name} className={`h-22 max-h-24 ${filter}`} />
                </div>
                <div className="mt-2 text-[11px] font-semibold leading-tight">{name}</div>
                <div className="text-[10px] opacity-55">MVSE Skates</div>
                <div className="mt-1 text-[12px] font-bold">{price}</div>
              </div>
            ))}
          </div>
          {t > 4.6 && (
            <div className="rise-in mt-3 flex items-center gap-3">
              <button className="rounded-lg bg-[#5a31f4] px-4 py-2 text-[12px] font-bold text-white">Buy with <i>shop</i> Pay</button>
              <span className="text-[10px] text-white/45">Powered by Shopify Agentic Storefronts &middot; ChatGPT, Copilot, Perplexity</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TinkerDemo({ t }: { t: number }) {
  const apps = [
    { name: 'Image', bg: 'bg-fuchsia-500', at: 0.5 },
    { name: 'Chat', bg: 'bg-emerald-500', at: 0.8 },
    { name: 'Video', bg: 'bg-sky-500', at: 1.1 },
    { name: 'Copy', bg: 'bg-amber-500', at: 1.4 },
    { name: 'Voice', bg: 'bg-violet-500', at: 1.7 },
    { name: 'Music', bg: 'bg-rose-500', at: 2.0 },
  ];
  const opened = t > 3.6;
  return (
    <div className="flex h-full items-center justify-center gap-10 p-6">
      <div className="hidden max-w-[240px] sm:block">
        <div className="text-[22px] font-bold text-white">Tinker</div>
        <p className="mt-2 font-serif text-[16px] leading-snug text-white/75">An app where entrepreneurs can play with the latest AI tools in a single place.</p>
        <div className="mt-4 text-[10px] uppercase tracking-[0.18em] text-white/40">Tap an app to begin</div>
      </div>
      <div className="relative h-[340px] w-[170px] rounded-[30px] border-[5px] border-[#2a2a2e] bg-[#f4f2ee] shadow-2xl">
        <div className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
        {!opened ? (
          <div className="grid grid-cols-3 gap-3 px-4 pt-12">
            {apps.map((a) => t > a.at && (
              <div key={a.name} className="pop-in flex flex-col items-center gap-1">
                <div className={`h-10 w-10 rounded-[12px] ${a.bg} shadow-md`} />
                <span className="text-[8px] font-medium text-black/70">{a.name}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="rise-in flex h-full flex-col pt-9">
            <div className="px-3 text-[9px] font-bold text-black/60">Image &middot; generate</div>
            <div className="mx-3 mt-2 flex-1 overflow-hidden rounded-xl">
              <img src="/img/model.jpg" alt="Generated" className="h-full w-full object-cover" />
            </div>
            <div className="m-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-2 shadow">
              <span className="flex-1 text-[8.5px] text-black/70"><Typing text="a skater at golden hour" t={t} from={3.9} to={5.2} /></span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-violet text-white"><ArrowUp size={9} /></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function NetworkDemo({ t }: { t: number }) {
  const tiles = [
    { name: 'MVSE Vangie Beanie', price: '$28.00', img: '/img/beanie.webp', at: 1.2 },
    { name: 'Forte Wheels', price: '$40.00', img: '/img/wheels.webp', at: 2.0 },
    { name: 'Yo Gro Deck', price: '$70.00', img: '/img/deck.webp', at: 2.8 },
    { name: 'Clementine Deck', price: '$65.00', img: '/img/deck.webp', at: 3.6 },
  ];
  const commission = Math.min(128.4, Math.max(0, (t - 1.2) * 24));
  return (
    <div className="grid h-full grid-cols-2 gap-6 p-6">
      <div className="relative hidden overflow-hidden rounded-xl sm:block">
        <img src="/img/marketing.jpg" alt="Billboard" className="h-full w-full object-cover" style={{ objectPosition: '75% 40%' }} />
        <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur">Your store, promoted everywhere</div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="text-[13px] font-bold text-white">Fill merchandise gaps instantly</div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {tiles.map((tile) => t > tile.at && (
            <div key={tile.name} className="pop-in rounded-lg bg-white p-2 text-ink">
              <div className="flex h-14 items-center justify-center rounded bg-cream">
                <img src={tile.img} alt={tile.name} className="max-h-13 max-h-14" />
              </div>
              <div className="mt-1.5 truncate text-[9.5px] font-semibold">{tile.name}</div>
              <div className="text-[9px] opacity-55">{tile.price} &middot; other brand</div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-emerald-400/15 px-3 py-2 text-[12px] font-bold text-emerald-300">
          Commission earned: ${commission.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

function McpDemo({ t }: { t: number }) {
  const lines: { code: ReactNode }[] = [
    { code: <><span className="text-fuchsia-400">import</span> {'{ Shopify }'} <span className="text-fuchsia-400">from</span> <span className="text-emerald-300">'@shopify/dev-mcp'</span>;</> },
    { code: <>&nbsp;</> },
    { code: <><span className="text-fuchsia-400">const</span> <span className="text-sky-300">agent</span> = <span className="text-sky-300">Shopify</span>.<span className="text-amber-300">agent</span>({'{'}</> },
    { code: <>&nbsp;&nbsp;catalog: <span className="text-emerald-300">'billions-of-products'</span>,</> },
    { code: <>&nbsp;&nbsp;checkout: <span className="text-emerald-300">'checkout-mcp'</span>,</> },
    { code: <>{'}'});</> },
    { code: <>&nbsp;</> },
    { code: <><span className="text-fuchsia-400">await</span> agent.<span className="text-amber-300">search</span>(<span className="text-emerald-300">'beginner skate deck'</span>);</> },
  ];
  const visible = Math.min(lines.length, Math.floor(t * 2.4));
  const checks = ['Schema validated · Admin API 2026-01', 'Catalog MCP · connected', 'Checkout MCP · ready'];
  return (
    <div className="grid h-full grid-cols-[1.4fr_1fr] gap-4 p-6">
      <div className="overflow-hidden rounded-xl bg-[#101014] ring-1 ring-white/10">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[10px] text-white/50">
          <span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2">agent.ts</span>
        </div>
        <pre className="p-4 font-mono text-[11px] leading-[1.7] text-white/85">
          {lines.slice(0, visible).map((l, i) => <div key={i} className="rise-in">{l.code}</div>)}
          {visible < lines.length && <span className="caret" />}
        </pre>
      </div>
      <div className="flex flex-col justify-center gap-2">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Shopify Dev MCP</div>
        {checks.map((c, i) => t > 3.4 + i * 0.7 && (
          <div key={c} className="rise-in flex items-center gap-2 rounded-lg bg-emerald-400/10 px-3 py-2 text-[11px] font-semibold text-emerald-300">
            <Check size={12} /> {c}
          </div>
        ))}
        {t > 6 && <div className="rise-in mt-1 font-mono text-[10px] text-white/50">&#10003; 0 errors &middot; production-ready code</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* shells                                                              */
/* ------------------------------------------------------------------ */

const DEMO_META: Record<DemoId, { title: string; caption: string; duration: number }> = {
  sidekick: { title: 'Sidekick — AI-powered expert', caption: 'Sidekick Pulse turns your store data into proactive next steps.', duration: 9 },
  agentic: { title: 'Shopify Agentic Storefronts', caption: 'Your products, discoverable and purchasable right inside AI chats.', duration: 8 },
  tinker: { title: 'Introducing Tinker', caption: 'Play with the latest AI tools in a single place.', duration: 8 },
  network: { title: 'Shopify Product Network', caption: 'Surface products from other Shopify brands and earn commission on every sale.', duration: 8 },
  mcp: { title: 'Shopify Dev MCP', caption: 'Every API call validated in real-time. Production-ready code, faster.', duration: 8 },
};

export function DemoModal({ id, prompt, onClose }: { id: DemoId; prompt?: string; onClose: () => void }) {
  const meta = DEMO_META[id];
  const { t, setT, playing, setPlaying } = useTimeline(meta.duration);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.26 } }}
      transition={{ duration: 0.3, ease: EASE }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={panelIn} animate={panelSettled} exit={panelOut} transition={panelTransition}
        className="w-[min(880px,94vw)] overflow-hidden rounded-2xl bg-[#0c0c10] ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="text-[12px] font-bold text-white">{meta.title}</div>
          <button onClick={onClose} aria-label="Close video" className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"><X size={14} /></button>
        </div>
        <div className="relative aspect-video w-full bg-[radial-gradient(90%_90%_at_50%_10%,#1b1430_0%,#0c0c10_70%)]">
          {id === 'sidekick' && <SidekickDemo t={t} prompt={prompt} />}
          {id === 'agentic' && <AgenticDemo t={t} />}
          {id === 'tinker' && <TinkerDemo t={t} />}
          {id === 'network' && <NetworkDemo t={t} />}
          {id === 'mcp' && <McpDemo t={t} />}
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'} className="rounded-full bg-white p-2 text-black">
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button onClick={() => { setT(0); setPlaying(true); }} aria-label="Restart" className="text-white/60 hover:text-white"><RotateCcw size={13} /></button>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-violet-bright" style={{ width: `${(t / meta.duration) * 100}%` }} />
          </div>
          <span className="hidden text-[10px] text-white/45 sm:block">{meta.caption}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function NotifyModal({ feature, onClose }: { feature: string; onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.26 } }}
      transition={{ duration: 0.3, ease: EASE }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={panelIn} animate={panelSettled} exit={panelOut} transition={panelTransition}
        className="w-[min(440px,92vw)] rounded-2xl bg-white p-7 text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <h3 className="text-[20px] font-bold tracking-tight">Get notified</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full bg-black/5 p-1.5 hover:bg-black/10"><X size={14} /></button>
        </div>
        {!done ? (
          <>
            <p className="mt-2 font-serif text-[16px] leading-snug text-ink-soft">This feature will be available soon. Sign up to get notified.</p>
            <div className="mt-3 inline-block rounded-full bg-violet/10 px-3 py-1 text-[11px] font-bold text-violet">{feature}</div>
            <form
              className="mt-5 flex gap-2"
              onSubmit={(e) => { e.preventDefault(); if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) setDone(true); }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="min-w-0 flex-1 rounded-lg border border-black/15 px-3 py-2.5 text-[13px] outline-none focus:border-violet"
              />
              <button type="submit" className="rounded-lg bg-ink px-4 py-2.5 text-[12px] font-bold text-white hover:bg-black">Sign up</button>
            </form>
            <p className="mt-4 text-[10px] leading-relaxed opacity-50">
              By signing up, you agree to receive marketing emails from Shopify. Personal data will be used in accordance with Shopify&rsquo;s{' '}
              <a href="https://www.shopify.com/legal/privacy" target="_blank" rel="noreferrer" className="underline">Privacy Policy</a>.
            </p>
          </>
        ) : (
          <div className="rise-in mt-6 flex flex-col items-center pb-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Check size={22} /></span>
            <div className="mt-3 text-[16px] font-bold">You&rsquo;re on the list.</div>
            <p className="mt-1 text-[12px] opacity-55">We&rsquo;ll email you when {feature} is available.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}