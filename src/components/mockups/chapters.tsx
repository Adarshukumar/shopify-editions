// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Globe, Landmark, Lock, Package, Play, Plus, Search, Send, Sparkles, Store, Truck, Zap } from 'lucide-react';
import { useApp } from '../../lib/app-context';
import { BlurRows, Phone, Scaled, Window } from './shared';
import { Storefront } from './sidekick';

function Pill({ children, tone = 'gray' }: { children: ReactNode; tone?: 'gray' | 'green' | 'violet' | 'amber' }) {
  const tones = {
    gray: 'bg-black/[0.06] text-black/60',
    green: 'bg-emerald-100 text-emerald-700',
    violet: 'bg-violet/10 text-violet',
    amber: 'bg-amber-100 text-amber-700',
  };
  return <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${tones[tone]}`}>{children}</span>;
}

/* ================= AGENTIC ================= */

export function KnowledgeBase() {
  const { openDemo } = useApp();
  return (
    <div className="relative">
      <Scaled width={920} height={430}>
        <div className="h-[430px] w-[920px] overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10">
          <div className="flex h-10 items-center gap-3 bg-[#1a1a1a] px-3">
            <span className="text-[10px] font-bold text-white">shopify</span>
            <div className="mx-auto flex w-[380px] items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-[9px] text-white/55">
              <Search size={10} /> Search
            </div>
            <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-200/90 text-[6px] font-extrabold text-emerald-900">M</span>
          </div>
          <div className="flex h-[390px]">
            <div className="w-[170px] shrink-0 border-r border-black/5 bg-[#f1f1f1] p-2 text-[9.5px] text-black/70">
              {['Home', 'Orders', 'Products', 'Customers', 'Marketing', 'Discounts', 'Content', 'Markets', 'Analytics'].map((n) => (
                <div key={n} className="rounded px-2 py-[4.5px]">{n}</div>
              ))}
              <div className="mt-2 px-2 text-[8px] font-semibold uppercase tracking-wide text-black/40">Agentic</div>
              <div className="rounded bg-violet/10 px-2 py-[4.5px] font-bold text-violet">Knowledge Base</div>
            </div>
            <div className="flex-1 p-6">
              <div className="text-[9px] opacity-50">&larr; Knowledge Base</div>
              <div className="mt-2 text-[16px] font-bold tracking-tight">Will I be hit by unexpected duties?</div>
              <div className="mt-4 rounded-lg border border-black/10 p-3">
                <div className="flex justify-between text-[8.5px] opacity-50"><span>Question</span><span>11/20</span></div>
                <div className="mt-1 text-[10.5px] font-medium">Will I be hit by unexpected duties?</div>
              </div>
              <div className="mt-3 rounded-lg border border-black/10 p-3">
                <div className="text-[8.5px] opacity-50">Answer</div>
                <div className="mt-1 text-[10.5px] leading-[1.6]">
                  No, you will not have to pay additional fees upon delivery. Everything is factored into the price of our products.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Scaled>
      <button
        onClick={() => openDemo('agentic')}
        aria-label="Play Agentic Storefronts video"
        className="absolute left-1/2 top-1/2 flex h-11 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-white/95 text-black shadow-2xl transition-transform hover:scale-110"
      >
        <Play size={15} fill="currentColor" />
      </button>
    </div>
  );
}

export function AgenticPhone() {
  return (
    <Phone className="h-[330px] w-[164px]">
      <div className="flex h-full flex-col bg-white pt-8">
        <div className="px-3 text-center text-[8px] font-bold opacity-60">AI chat</div>
        <div className="mt-2 flex justify-end px-2">
          <div className="rounded-xl rounded-br-sm bg-black/[0.06] px-2 py-1.5 text-[7.5px]">gift ideas for a skater?</div>
        </div>
        <div className="mt-2 px-2">
          <div className="rounded-lg border border-black/10 p-1.5">
            <div className="flex h-12 items-center justify-center rounded bg-cream"><img src="/img/deck.webp" alt="" className="h-11" /></div>
            <div className="mt-1 text-[7px] font-bold leading-tight">Clementine Deck</div>
            <div className="text-[7px] opacity-55">$65.00 · MVSE</div>
          </div>
        </div>
        <div className="mx-2 mt-auto mb-3 flex items-center gap-1.5 rounded-full border border-black/10 px-2.5 py-1.5 text-[7.5px] opacity-70">
          <Plus size={9} /> Ask anything <span className="ml-auto h-3.5 w-3.5 rounded-full bg-black" />
        </div>
      </div>
    </Phone>
  );
}

export function AgenticChannels() {
  return (
    <div className="flex flex-col items-stretch gap-4 rounded-xl bg-white p-6 shadow-xl ring-1 ring-black/5 md:flex-row md:items-center">
      <div className="rounded-lg bg-ink px-4 py-3 text-center text-white">
        <div className="text-[9px] uppercase tracking-[0.16em] opacity-60">Set up once</div>
        <div className="text-[13px] font-bold">Your store data</div>
      </div>
      <ArrowRight size={16} className="mx-auto shrink-0 rotate-90 opacity-40 md:rotate-0" />
      <div className="grid flex-1 grid-cols-3 gap-3">
        {['ChatGPT', 'Copilot', 'Perplexity'].map((c) => (
          <div key={c} className="rounded-lg border border-black/10 px-3 py-3 text-center">
            <div className="text-[12px] font-bold">{c}</div>
            <div className="mt-1 flex items-center justify-center gap-1 text-[8.5px] font-bold text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
            </div>
          </div>
        ))}
      </div>
      <div className="text-center text-[9px] font-semibold opacity-45 md:w-24">More channels coming soon</div>
    </div>
  );
}

/* ================= ONLINE ================= */

export function RolloutsMockup() {
  return (
    <Window title="Rollouts" icon={<Zap size={11} className="text-violet" />} right={<Pill tone="green">Running</Pill>}>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-bold tracking-tight">Theme: Horizon — Spring refresh</span>
          <Pill tone="violet">A/B test</Pill>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {[
            { v: 'A · Control', share: '50%', conv: '2.8%', img: '/img/skater.jpg', win: false },
            { v: 'B · Variant', share: '50%', conv: '3.4%', img: '/img/model.jpg', win: true },
          ].map((x) => (
            <div key={x.v} className={`overflow-hidden rounded-lg border ${x.win ? 'border-violet ring-2 ring-violet/20' : 'border-black/10'}`}>
              <img src={x.img} alt="" className="h-24 w-full object-cover" loading="lazy" />
              <div className="flex items-center justify-between px-3 py-2">
                <div>
                  <div className="text-[10px] font-bold">{x.v}</div>
                  <div className="text-[8.5px] opacity-50">{x.share} of traffic</div>
                </div>
                <div className="text-right">
                  <div className={`text-[13px] font-bold ${x.win ? 'text-violet' : ''}`}>{x.conv}</div>
                  <div className="text-[8px] opacity-50">conversion {x.win && <span className="font-bold text-emerald-600">+21%</span>}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-black/[0.04] px-3 py-2.5 text-[10px]">
          <span className="font-bold">Scheduled launch</span> Dec 17, 9:00 AM
          <span className="ml-auto rounded-md bg-ink px-2.5 py-1 text-[9px] font-bold text-white">Publish winner</span>
        </div>
      </div>
    </Window>
  );
}

export function SimGymMockup() {
  const feed = [
    ['Agent 12', 'added Clementine Deck to cart', 'green'],
    ['Agent 7', 'abandoned at shipping — price sensitive', 'amber'],
    ['Agent 23', 'compared 3 decks, chose Freedom', 'green'],
    ['Agent 4', 'bounced on hero — message unclear', 'amber'],
  ] as const;
  return (
    <Window title="SimGym — simulate shoppers" icon={<Sparkles size={11} className="text-violet" />} right={<Pill tone="violet">10,000 agents</Pill>}>
      <div className="grid gap-4 p-5 md:grid-cols-[1fr_1.3fr]">
        <div>
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[7px] font-bold text-white ${i % 5 === 0 ? 'bg-amber-400' : i % 3 === 0 ? 'bg-fuchsia-500' : 'bg-violet-bright'}`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            ))}
          </div>
          <div className="mt-3 text-[9px] leading-relaxed opacity-55">AI agents trained on data from billions of purchases walk your store like real shoppers.</div>
        </div>
        <div>
          <div className="space-y-2">
            {feed.map(([a, t, tone]) => (
              <div key={t} className="flex items-center gap-2 rounded-lg bg-black/[0.04] px-3 py-2 text-[9.5px]">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'green' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <b>{a}</b> {t}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-violet/10 px-3 py-2.5 text-[10px] font-semibold text-violet">
            Recommendation: lower free-shipping threshold to $75 before going live.
          </div>
        </div>
      </div>
    </Window>
  );
}

export function ThemeEditorVisual() {
  return (
    <div className="absolute inset-0 bg-[#dfe3e6]">
      <div className="absolute inset-x-[8%] top-[12%]">
        <Window title="Theme editor" icon={<Store size={11} className="opacity-60" />}>
          <div className="grid grid-cols-[1fr_1.4fr] gap-2 p-3">
            <div className="space-y-1.5">
              {['Header', 'Hero', 'Featured collection', 'Products', 'Markets', 'Metafields'].map((s, i) => (
                <div key={s} className={`rounded px-2 py-1.5 text-[8px] font-semibold ${i === 4 ? 'bg-violet/10 text-violet' : 'bg-black/[0.04]'}`}>{s}</div>
              ))}
            </div>
            <div className="overflow-hidden rounded border border-black/10">
              <img src="/img/skater.jpg" alt="" className="h-16 w-full object-cover" loading="lazy" />
              <div className="p-2"><BlurRows rows={3} /></div>
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function MobileThemeVisual() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#8b6fb0,#4a3670)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[8%] h-[86%] w-[52%] -translate-x-1/2">
        <div className="flex h-full flex-col bg-white pt-8">
          <div className="px-3 text-[8px] font-bold">Generate theme</div>
          <div className="mx-3 mt-2 rounded-lg bg-violet/10 px-2 py-2 text-[7.5px] leading-snug text-violet">“A minimal skate shop with bold type”</div>
          <div className="mx-3 mt-2 flex-1 overflow-hidden rounded-lg border border-black/10">
            <img src="/img/skater.jpg" alt="" className="h-1/2 w-full object-cover" loading="lazy" />
            <div className="p-2"><BlurRows rows={2} /></div>
          </div>
          <div className="m-3 rounded-full bg-ink py-1.5 text-center text-[8px] font-bold text-white">Publish</div>
        </div>
      </Phone>
    </div>
  );
}

export function WordPressVisual() {
  return (
    <div className="absolute inset-0 bg-[#e8e4dc]">
      <div className="absolute inset-x-[8%] top-[14%]">
        <Window title="wordpress.com — shop" icon={<Globe size={11} className="opacity-60" />}>
          <div className="p-3">
            <div className="flex items-center gap-2 text-[9px] font-bold"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#21759b] text-[7px] text-white">W</span> Blog + Shopify plugin</div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {['/img/deck.webp', '/img/beanie.webp', '/img/wheels.webp'].map((s) => (
                <div key={s} className="rounded border border-black/10 p-1.5">
                  <div className="flex h-10 items-center justify-center"><img src={s} alt="" className="max-h-full" loading="lazy" /></div>
                  <div className="mt-1 rounded bg-[#5a31f4] py-0.5 text-center text-[6.5px] font-bold text-white">Add to cart</div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-center gap-1 rounded bg-black/[0.04] py-1.5 text-[8px] font-semibold opacity-70">
              <Lock size={8} /> Shopify checkout
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function TinkerVideo() {
  const { openDemo } = useApp();
  return (
    <button onClick={() => openDemo('tinker')} className="group relative block h-full w-full overflow-hidden rounded-xl ring-1 ring-white/15" aria-label="Play Tinker video">
      <img src="/img/agentic.jpg" alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" style={{ objectPosition: '78% 18%' }} loading="lazy" />
      <span className="absolute left-1/2 top-1/2 flex h-11 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-white/95 text-black shadow-2xl transition-transform group-hover:scale-110">
        <Play size={15} fill="currentColor" />
      </span>
    </button>
  );
}

/* ================= RETAIL ================= */

export function QuickCountCard() {
  const [count, setCount] = useState(12);
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#2e6b63,#143c37)' }}>
      <div className="grain" />
      <div className="absolute left-1/2 top-[8%] w-[72%] -translate-x-1/2 rounded-xl bg-[#101214] p-3.5 text-white shadow-2xl ring-1 ring-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10"><img src="/img/deck.webp" alt="" className="h-8" /></span>
          <div>
            <div className="text-[10.5px] font-bold leading-tight">Piscine Skateboard Deck</div>
            <div className="text-[8px] opacity-55">12 expected</div>
          </div>
        </div>
        <div className="mt-3 text-[8px] opacity-55">Counted</div>
        <div className="mt-1 flex items-center gap-2">
          <button onClick={() => setCount((c) => Math.max(0, c - 1))} aria-label="Decrease count" className="flex h-7 w-9 items-center justify-center rounded-md bg-violet-bright text-[13px] font-bold hover:bg-violet">−</button>
          <span className="w-8 text-center text-[13px] font-bold tabular-nums">{count}</span>
          <button onClick={() => setCount((c) => c + 1)} aria-label="Increase count" className="flex h-7 w-9 items-center justify-center rounded-md bg-violet-bright text-[13px] font-bold hover:bg-violet">+</button>
        </div>
        {[['Variant', 'Piscine - 8.25in'], ['SKU', '847210'], ['Barcode', '8341670919']].map(([k, v]) => (
          <div key={k} className="mt-2 flex justify-between text-[8px]"><span className="opacity-50">{k}</span><span className="font-semibold">{v}</span></div>
        ))}
        <div className="barcode mt-2 h-6 text-white/85" />
        <div className="barcode mt-1.5 h-6 text-white/85" />
      </div>
    </div>
  );
}

export function POSEditorVisual() {
  return (
    <div className="absolute inset-0 bg-[#e3e1da]">
      <div className="absolute left-[5%] top-[10%] w-[52%]">
        <Window title="In store experience" icon={<Store size={10} className="opacity-60" />}>
          <div className="p-2.5 text-[8px]">
            <div className="rounded bg-black/[0.04] px-2 py-1.5 font-bold">Smart grid template</div>
            <div className="mt-1 px-2 opacity-55">Editing · Courier basic</div>
            <div className="mt-1 px-2 opacity-55">Assigned to services at 3 locations</div>
            <div className="mt-2 rounded-lg border border-black/10 bg-white shadow-lg">
              <div className="flex items-center gap-1 px-2 py-1.5 font-bold">Smart grid <Check size={9} className="ml-auto text-violet" /></div>
              {['Lock screen', 'Printed receipts', 'Customer display'].map((r) => (
                <div key={r} className="border-t border-black/5 px-2 py-1.5 opacity-70">{r}</div>
              ))}
            </div>
          </div>
        </Window>
      </div>
      <div className="absolute right-[5%] top-[22%] w-[42%]">
        <Window dark title={undefined}>
          <div className="grid grid-cols-2 gap-1.5 p-2.5">
            {['Add custom sale', 'Apply discount', 'Add gift card', 'Load draft order', 'Ship all items', 'Attribute sale'].map((t) => (
              <div key={t} className="rounded bg-white/[0.07] px-2 py-2.5 text-[7px] font-semibold text-white/80">{t}</div>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}

export function UberDirectCard() {
  return (
    <div className="absolute inset-0 bg-[#e9e7e2]">
      <svg className="absolute inset-0 h-full w-full text-black/[0.08]" viewBox="0 0 400 300" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="6">
        <path d="M-10 60 H410 M-10 150 H410 M-10 240 H410 M60 -10 V310 M170 -10 V310 M300 -10 V310" />
      </svg>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" fill="none">
        <path d="M60 240 L170 240 L170 150 L300 150 L300 60" stroke="#111" strokeWidth="3" strokeDasharray="6 5" />
        <circle cx="60" cy="240" r="6" fill="#111" />
        <circle cx="300" cy="60" r="7" fill="#f91e8e" />
      </svg>
      <div className="absolute left-[6%] top-[7%] rounded-lg bg-white px-3 py-2 text-[11px] font-extrabold shadow-lg">Uber<br />Direct</div>
      <div className="absolute bottom-[6%] right-[5%] w-[68%] rounded-xl bg-[#101214] p-3 text-white shadow-2xl">
        <div className="flex justify-between text-[9px] font-bold">New order <span className="opacity-50">1 item</span></div>
        <div className="mt-2 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-bright text-[7px] font-bold">RN</span>
          <div>
            <div className="text-[9px] font-bold">Ron Nee</div>
            <div className="text-[7px] opacity-55">1 order · ron.nee@email.com</div>
          </div>
        </div>
        <div className="mt-2 border-t border-white/10 pt-2 text-[7.5px] opacity-70">
          <b className="text-white">Ship 1 item</b><br />201 E 10th St, San Francisco, CA 94102
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-white/[0.07] p-1.5">
          <img src="/img/wheels.webp" alt="" className="h-6 w-6 object-contain" />
          <span className="text-[8px] font-semibold">MVSE Skateboard Bearings</span>
          <span className="ml-auto text-[8px] font-bold">$18.00</span>
        </div>
        <div className="mt-2 rounded-md bg-white py-1.5 text-center text-[8px] font-bold text-black">Get for delivery</div>
      </div>
    </div>
  );
}

export function ScannerVisual() {
  return (
    <div className="absolute inset-0 bg-[#dcd9d0]">
      <div className="absolute left-1/2 top-[30%] h-[34%] w-[46%] -translate-x-1/2 rounded-[14px] bg-[#17181a] shadow-2xl">
        <div className="absolute left-[12%] top-[18%] h-[30%] w-[76%] rounded-md bg-[#26282c]" />
        <div className="absolute bottom-[14%] left-[12%] h-[10%] w-[30%] rounded bg-red-500/80" />
      </div>
      <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[9px] font-bold shadow">HID-compatible · plug &amp; play</div>
    </div>
  );
}

export function SubscriptionsPOSVisual() {
  return (
    <div className="absolute inset-0 bg-[#e3e1da]">
      <div className="absolute inset-x-[10%] top-[16%]">
        <Window dark title={undefined}>
          <div className="p-3">
            <div className="flex items-center gap-2">
              <img src="/img/beanie.webp" alt="" className="h-8 w-8 object-contain" />
              <div className="text-[9px] font-bold text-white">MVSE Vangie Beanie</div>
              <span className="ml-auto text-[9px] font-bold text-white">$28.00</span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-white/[0.08] px-2.5 py-2">
              <span className="text-[8.5px] font-semibold text-white/85">Subscribe &amp; save 10% · monthly</span>
              <span className="flex h-4 w-7 items-center rounded-full bg-emerald-400 px-0.5"><span className="ml-auto h-3 w-3 rounded-full bg-white" /></span>
            </div>
            <div className="mt-2 rounded-md bg-violet-bright py-1.5 text-center text-[8px] font-bold text-white">Add subscription to cart</div>
          </div>
        </Window>
      </div>
    </div>
  );
}

/* ================= MARKETING ================= */

export function BrowserMockup() {
  return (
    <Scaled width={900} height={680}>
      <div className="h-[680px] w-[900px] overflow-hidden rounded-t-2xl bg-[#5b2a86] p-3 shadow-2xl">
        <div className="flex items-center gap-2 pb-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex-1 rounded-md bg-black/25 px-3 py-1 text-[9px] text-white/70">mvse.com</div>
        </div>
        <Storefront />
      </div>
    </Scaled>
  );
}

export function ShopChannelCard() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(140deg,#7fae62,#3f6a35)' }}>
      <div className="grain" />
      <img src="/img/deck.webp" alt="" className="absolute right-[6%] top-[10%] h-[80%] rotate-[14deg] hue-rotate-[90deg] drop-shadow-2xl" loading="lazy" />
      <div className="absolute left-[7%] top-[18%] w-[52%]">
        <Window title="Sales channels › Shop" icon={<Store size={10} className="opacity-60" />}>
          <div className="p-2 text-[9px]">
            {['Catalog', 'Reviews', 'Promise', 'Advertising', 'Publishing'].map((r) => (
              <div key={r} className={`rounded px-2 py-1.5 ${r === 'Advertising' ? 'bg-violet/10 font-bold text-violet' : 'opacity-70'}`}>{r}</div>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}

export function MessagingPhoneCard() {
  const { openDemo } = useApp();
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#8f2a63,#3c0f33)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[7%] h-[88%] w-[56%] -translate-x-1/2">
        <div className="relative flex h-full flex-col">
          <img src="/img/flowers.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="relative pt-9 text-center text-white drop-shadow">
            <div className="text-[8px] font-semibold">Wednesday, Dec 17</div>
            <div className="text-[26px] font-bold">9:41</div>
          </div>
          <button onClick={() => openDemo('sidekick', 'Send an SMS campaign to all subscribers')} className="relative mx-2 mt-auto mb-3 rounded-xl bg-white/95 p-2 text-left shadow-xl backdrop-blur">
            <div className="flex items-center gap-1 text-[7.5px] font-bold"><Send size={8} className="text-violet" /> Message</div>
            <div className="mt-1 rounded-md border border-black/10 px-1.5 py-1 text-[7px] opacity-60">Send to All subscribers</div>
          </button>
        </div>
      </Phone>
    </div>
  );
}

export function FormsVisual() {
  return (
    <div className="absolute inset-0 bg-[#e6e3da]">
      <div className="absolute inset-x-[9%] top-[13%]">
        <Window title="Form — Newsletter signup" icon={<Plus size={10} className="opacity-60" />} right={<Pill tone="violet">19 languages</Pill>}>
          <div className="grid grid-cols-2 gap-2 p-3">
            <div>
              <div className="rounded border border-black/10 px-2 py-1.5 text-[8px] opacity-60">Email address</div>
              <div className="mt-1.5 rounded bg-ink py-1.5 text-center text-[8px] font-bold text-white">Subscribe</div>
            </div>
            <div className="rounded-lg border border-black/10 bg-white shadow-lg">
              <div className="flex items-center px-2 py-1.5 text-[8px] font-bold">English <ChevronDown size={8} className="ml-auto" /></div>
              {['Français', 'Deutsch', 'Español', '日本語'].map((l) => (
                <div key={l} className="border-t border-black/5 px-2 py-1 text-[8px] opacity-70">{l}</div>
              ))}
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function SegmentTemplatesVisual() {
  return (
    <div className="absolute inset-0 bg-[#dfe4e0]">
      <div className="absolute inset-x-[9%] top-[13%]">
        <Window title="Segment templates" icon={<Search size={10} className="opacity-60" />}>
          <div className="p-3">
            <div className="flex items-center gap-1.5 rounded-full border border-black/10 px-2.5 py-1.5 text-[8px] opacity-60"><Search size={8} /> Search templates</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['High AOV', 'Lapsed 90 days', 'Subscribers', 'First-time buyers', 'VIP', 'Local pickup', 'Win back'].map((t) => (
                <span key={t} className="rounded-full bg-black/[0.05] px-2 py-1 text-[7.5px] font-semibold">{t}</span>
              ))}
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

/* ================= CHECKOUT ================= */

export function ShopButtonVisual() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-xl ring-1 ring-black/5">
      <div className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-45">Express checkout</div>
      <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#5a31f4] py-3 text-[15px] font-bold text-white transition-transform hover:scale-[1.01]">
        <span className="italic">shop</span> Pay
        <span className="rounded bg-white/20 px-2 py-0.5 text-[11px] font-semibold tracking-wide">•••• 4242</span>
      </button>
      <div className="mt-2 text-center text-[10px] opacity-50">Your saved card, recognized automatically</div>
      <div className="my-4 flex items-center gap-3 text-[9px] opacity-40"><span className="h-px flex-1 bg-black/20" /> OR <span className="h-px flex-1 bg-black/20" /></div>
      <div className="rounded-lg border border-black/15 px-3 py-2.5 text-[11px] opacity-50">Email address</div>
    </div>
  );
}

export function CheckoutEditorVisual() {
  return (
    <Window title="Checkout and accounts editor" icon={<Store size={11} className="opacity-60" />}>
      <div className="p-5">
        <div className="flex flex-wrap gap-1.5">
          {['United States', 'France', 'B2B buyers'].map((m, i) => (
            <span key={m} className={`rounded-full px-3 py-1 text-[9px] font-bold ${i === 1 ? 'bg-ink text-white' : 'bg-black/[0.05]'}`}>{m}</span>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-black/10 p-4">
            <div className="flex items-center justify-between">
              <span className="font-gothic text-[13px]">mvse</span>
              <span className="text-[8px] opacity-50">Cart · $105.00</span>
            </div>
            <div className="mt-3 rounded-md bg-[#5a31f4] py-2 text-center text-[9px] font-bold text-white"><span className="italic">shop</span> Pay · •••• 4242</div>
            <div className="mt-2 space-y-1.5"><BlurRows rows={3} /></div>
            <div className="mt-3 rounded bg-black/[0.04] px-2 py-1.5 text-[8px] opacity-60">Livraison suivie · duties included</div>
          </div>
          <div className="space-y-1.5">
            {['Branding', 'Header', 'Cart summary', 'Payment methods', 'Footer'].map((b, i) => (
              <div key={b} className={`flex items-center rounded px-2.5 py-2 text-[9px] font-semibold ${i === 0 ? 'bg-violet/10 text-violet' : 'bg-black/[0.04]'}`}>
                {b} <Plus size={9} className="ml-auto opacity-40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

/* ================= OPERATIONS ================= */

export function TransfersVisual() {
  const rows = [
    ['Inbound · 240 units', 'In transit', 'amber'],
    ['From: Unspecified location', 'Receiving', 'violet'],
    ['Inbound · 86 units', 'Received', 'green'],
  ] as const;
  return (
    <div className="absolute inset-0 bg-[#e2dfd6]">
      <div className="absolute inset-x-[8%] top-[13%]">
        <Window title="Transfers" icon={<Truck size={10} className="opacity-60" />}>
          <div className="space-y-1.5 p-3">
            {rows.map(([t, s, tone]) => (
              <div key={t} className="flex items-center rounded-lg bg-black/[0.03] px-2.5 py-2 text-[8.5px] font-semibold">
                {t} <span className="ml-auto"><Pill tone={tone}>{s}</Pill></span>
              </div>
            ))}
            <div className="rounded-lg border border-dashed border-black/20 px-2.5 py-2 text-[8.5px] opacity-55">+ Receive from unspecified location</div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function QuickSaleVisual() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#a08347,#5f4a22)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[7%] h-[88%] w-[54%] -translate-x-1/2">
        <div className="flex h-full flex-col bg-white pt-9">
          <div className="px-3 text-[8px] font-bold opacity-60">Quick sale</div>
          <div className="mt-2 text-center text-[24px] font-bold tracking-tight">$65.00</div>
          <div className="mx-3 mt-2 grid grid-cols-3 gap-1">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((n) => (
              <div key={n} className="rounded bg-black/[0.04] py-1.5 text-center text-[9px] font-semibold">{n}</div>
            ))}
          </div>
          <div className="mx-3 mt-auto mb-3 rounded-lg bg-ink py-2 text-center text-[8.5px] font-bold text-white">Tap to Pay</div>
        </div>
      </Phone>
    </div>
  );
}

export function WatchVisual() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#3a3f4a,#15171c)' }}>
      <div className="grain" />
      <div className="absolute left-1/2 top-1/2 h-[64%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-[34px] border-[7px] border-[#0a0a0b] bg-black shadow-2xl">
        <div className="flex h-full flex-col justify-center rounded-[26px] bg-gradient-to-b from-[#101318] to-[#05070a] p-3 text-white">
          <div className="text-[7px] uppercase tracking-widest text-emerald-300">Today</div>
          <div className="text-[17px] font-bold tracking-tight">$4,280</div>
          <svg viewBox="0 0 100 26" className="mt-1 w-full text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M0 20 L14 16 L28 18 L42 10 L56 13 L70 6 L84 9 L100 3" />
          </svg>
          <div className="mt-2 flex gap-2 text-[7px]">
            <span className="rounded-full bg-white/10 px-2 py-0.5">Orders 38</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5">Live 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeatmapVisual() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heat = (d: number, h: number) => {
    const peak = Math.exp(-Math.pow(h - 13, 2) / 26) * (d >= 4 ? 1.25 : 0.85) + (d === 5 && h > 17 ? 0.35 : 0);
    return Math.min(1, peak);
  };
  return (
    <Window title="Sales by hour and day of week" icon={<Zap size={11} className="text-violet" />} right={<Pill tone="violet">Heatmap</Pill>}>
      <div className="p-5">
        <div className="grid grid-cols-[34px_repeat(12,1fr)] gap-1">
          {days.map((d, di) => (
            <div key={d} className="contents">
              <span className="flex items-center text-[8px] font-semibold opacity-50">{d}</span>
              {Array.from({ length: 12 }).map((_, hi) => (
                <div key={hi} className="aspect-[1.6/1] rounded-[3px]" style={{ background: `rgba(109,40,217,${0.06 + heat(di, hi + 8) * 0.9})` }} />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[8px] opacity-50">
          8:00 <span className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-violet/5 to-violet" /> 20:00
          <span className="ml-3 font-bold text-violet">Peak: Fri 1–3pm</span>
        </div>
      </div>
    </Window>
  );
}

/* ================= SHOP APP ================= */

export function DynamicStorefrontCard() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#8d7cc0,#463569)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[6%] h-[90%] w-[64%] -translate-x-1/2">
        <div className="flex h-full flex-col bg-white pt-8">
          <div className="flex items-center justify-between px-3">
            <span className="font-gothic text-[11px]">mvse</span>
            <span className="rounded-full bg-violet/10 px-2 py-0.5 text-[6.5px] font-bold text-violet">For you</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5 px-3">
            {[
              ['/img/deck.webp', 'Clementine', '$65'],
              ['/img/beanie.webp', 'Vangie Beanie', '$28'],
              ['/img/wheels.webp', 'Forte Wheels', '$40'],
              ['/img/deck.webp', 'Freedom', '$80'],
            ].map(([img, n, p], i) => (
              <div key={n} className={`rounded-lg border border-black/10 p-1.5 ${i === 0 ? 'ring-2 ring-violet/40' : ''}`}>
                <div className="flex h-10 items-center justify-center"><img src={img} alt="" className={`max-h-full ${i === 3 ? 'hue-rotate-[230deg]' : ''}`} loading="lazy" /></div>
                <div className="mt-1 text-[6.5px] font-bold">{n}</div>
                <div className="text-[6.5px] opacity-50">{p}</div>
              </div>
            ))}
          </div>
          <div className="mx-3 mt-auto mb-3 rounded-full bg-black/[0.05] py-1.5 text-center text-[7px] font-semibold opacity-60">Personalized for each shopper</div>
        </div>
      </Phone>
    </div>
  );
}

export function DealsFeedCard() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#d86fa8,#7c2660)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[6%] h-[90%] w-[64%] -translate-x-1/2">
        <div className="flex h-full flex-col bg-white pt-8">
          <div className="px-3 text-[9px] font-extrabold">Deals</div>
          <div className="mt-2 space-y-1.5 px-3">
            {[
              ['Forte Wheels', '-30%', '$28.00', '$40.00'],
              ['Vangie Beanie', '-20%', '$22.40', '$28.00'],
              ['Yo Gro Deck', 'Price drop', '$59.00', '$70.00'],
            ].map(([n, off, now, was]) => (
              <div key={n} className="flex items-center gap-2 rounded-lg border border-black/10 p-1.5">
                <img src="/img/wheels.webp" alt="" className="h-7 w-7 object-contain" />
                <div className="min-w-0">
                  <div className="truncate text-[7px] font-bold">{n}</div>
                  <div className="text-[6.5px]"><b>{now}</b> <s className="opacity-40">{was}</s></div>
                </div>
                <span className="ml-auto rounded-full bg-rose-100 px-1.5 py-0.5 text-[6px] font-extrabold text-rose-600">{off}</span>
              </div>
            ))}
          </div>
          <div className="mx-3 mt-auto mb-3 rounded-lg bg-ink py-1.5 text-center text-[7.5px] font-bold text-white">Shop the drop</div>
        </div>
      </Phone>
    </div>
  );
}

export function ShoppableVideoCard() {
  return (
    <div className="absolute inset-0 bg-[#101014]">
      <Phone className="absolute left-1/2 top-[6%] h-[90%] w-[64%] -translate-x-1/2">
        <div className="relative h-full">
          <img src="/img/skater.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-8">
            <div className="flex items-center gap-1.5 rounded-lg bg-white/95 p-1.5 shadow-xl">
              <img src="/img/deck.webp" alt="" className="h-6" />
              <div className="min-w-0">
                <div className="truncate text-[6.5px] font-bold">Yo Gro Skateboard Deck</div>
                <div className="text-[6.5px] opacity-55">$70.00</div>
              </div>
              <span className="ml-auto rounded bg-[#5a31f4] px-1.5 py-1 text-[6px] font-bold text-white">Buy</span>
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-[6.5px] font-semibold text-white/85">
              <Play size={7} fill="currentColor" /> 12.4k views · ranked by AI
            </div>
          </div>
        </div>
      </Phone>
    </div>
  );
}

export function CustomPagesVisual() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-xl ring-1 ring-black/5">
      <div className="flex items-center gap-2 text-[10px] font-bold"><Store size={11} className="text-violet" /> Product page builder</div>
      <div className="mt-3 grid grid-cols-[1fr_1.2fr] gap-3">
        <div className="space-y-1.5">
          {['Brand banner', 'Video section', 'Specs table', 'Reviews', 'Related products'].map((s, i) => (
            <div key={s} className={`rounded px-2 py-1.5 text-[8.5px] font-semibold ${i === 1 ? 'bg-violet/10 text-violet' : 'bg-black/[0.04]'}`}>{s}</div>
          ))}
        </div>
        <div className="overflow-hidden rounded-lg border border-black/10">
          <img src="/img/skater.jpg" alt="" className="h-20 w-full object-cover" loading="lazy" />
          <div className="p-2"><BlurRows rows={3} /></div>
          <div className="mx-2 mb-2 rounded bg-ink py-1 text-center text-[7.5px] font-bold text-white">Add to cart · $70</div>
        </div>
      </div>
    </div>
  );
}

/* ================= B2B ================= */

export function CollectiveVisual({ directory = false }: { directory?: boolean }) {
  const rows = directory
    ? [['Alpine Boards Co.', 'Denver, US'], ['Harbor Skates', 'Lisbon, PT'], ['Nordic Supply', 'Oslo, NO']]
    : [['Alpine Boards Co.', '35 new countries'], ['Harbor Skates', 'Net 30'], ['Nordic Supply', 'Price lists']];
  return (
    <Window
      title={directory ? 'Collective · Retailer directory' : 'Shopify Collective'}
      icon={<Globe size={11} className="text-violet" />}
      right={!directory ? <Pill tone="green">+35 countries</Pill> : undefined}
    >
      <div className="space-y-1.5 p-4">
        {rows.map(([n, meta], i) => (
          <div key={n} className="flex items-center gap-2.5 rounded-lg bg-black/[0.03] px-3 py-2.5">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[8px] font-bold text-white ${['bg-violet-bright', 'bg-emerald-500', 'bg-amber-500'][i]}`}>{n[0]}</span>
            <div>
              <div className="text-[10.5px] font-bold">{n}</div>
              <div className="text-[8.5px] opacity-50">{meta}</div>
            </div>
            <button className="ml-auto rounded-md bg-ink px-2.5 py-1 text-[8.5px] font-bold text-white hover:bg-black">Connect</button>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function ACHVisual() {
  return (
    <div className="absolute inset-0 bg-[#e5e2d9]">
      <div className="absolute inset-x-[9%] top-[12%]">
        <Window title="B2B checkout" icon={<Landmark size={10} className="opacity-60" />} right={<Pill>Net 30</Pill>}>
          <div className="p-3">
            {[['ACH bank transfer', true], ['Card', false], ['Pay later', false]].map(([label, sel]) => (
              <div key={label as string} className={`mb-1.5 flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[9px] font-semibold ${sel ? 'border-violet bg-violet/5' : 'border-black/10 opacity-60'}`}>
                <span className={`flex h-3 w-3 items-center justify-center rounded-full border ${sel ? 'border-violet' : 'border-black/30'}`}>
                  {sel && <span className="h-1.5 w-1.5 rounded-full bg-violet" />}
                </span>
                {label as string}
                {sel && <Landmark size={10} className="ml-auto text-violet" />}
              </div>
            ))}
            <div className="mt-2 rounded-lg bg-ink py-2 text-center text-[9.5px] font-bold text-white">Pay $4,820.00</div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function PaymentRequestsVisual() {
  return (
    <Window title="Payment requests · Order #1042" icon={<Send size={11} className="text-violet" />}>
      <div className="space-y-1.5 p-4">
        {[
          ['Shipment 1 of 3 · 120 units', '$1,930.00', 'Paid', 'green'],
          ['Shipment 2 of 3 · 80 units', '$1,286.00', 'Request sent', 'violet'],
          ['Shipment 3 of 3 · 100 units', '$1,604.00', 'Draft', 'gray'],
        ].map(([s, amt, status, tone]) => (
          <div key={s} className="flex items-center gap-3 rounded-lg bg-black/[0.03] px-3 py-2.5 text-[10px]">
            <Package size={12} className="shrink-0 opacity-50" />
            <div>
              <div className="font-bold">{s}</div>
              <div className="text-[8.5px] opacity-50">{amt}</div>
            </div>
            <span className="ml-auto"><Pill tone={tone as 'green'}>{status}</Pill></span>
          </div>
        ))}
        <button className="mt-1 w-full rounded-lg border border-dashed border-black/20 py-2 text-[9.5px] font-bold opacity-60 hover:opacity-100">+ Send request for shipment 3</button>
      </div>
    </Window>
  );
}

/* ================= FINANCE ================= */

export function CapitalVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#241539] via-[#3b1d63] to-[#1a0f2b] p-6 text-white shadow-2xl">
      <div className="grain" />
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-60">Shopify Capital</span>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-bold">Flex account</span>
      </div>
      <div className="mt-5 text-[11px] opacity-60">Available funding</div>
      <div className="text-[34px] font-bold tracking-tight">$86,000</div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400" />
      </div>
      <div className="mt-2 flex justify-between text-[9px] opacity-60"><span>$32,700 in use</span><span>Replenishes as you repay</span></div>
      <div className="mt-4 rounded-lg bg-white/10 px-3 py-2.5 text-[10px] font-semibold">Only pay fees on your outstanding balance.</div>
    </div>
  );
}

export function BalanceVisual() {
  return (
    <Window title="Shopify Balance" icon={<Landmark size={11} className="text-emerald-600" />} right={<Pill tone="green">Auto-transfers on</Pill>}>
      <div className="p-5">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[['Operating', '$48,210', '40%'], ['Inventory', '$30,140', '25%'], ['Expenses', '$24,105', '20%'], ['Savings', '$18,080', '15%']].map(([n, v, pct]) => (
            <div key={n} className="rounded-lg border border-black/10 p-3">
              <div className="text-[9px] opacity-55">{n}</div>
              <div className="text-[15px] font-bold tracking-tight">{v}</div>
              <div className="mt-1 text-[8.5px] font-bold text-emerald-600">{pct} of each payout</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-black/[0.04] px-3 py-2.5 text-[10px]">
          <Zap size={11} className="text-amber-500" />
          <b>Rule:</b> Every payout → split automatically
          <span className="ml-auto flex h-4 w-7 items-center rounded-full bg-emerald-400 px-0.5"><span className="ml-auto h-3 w-3 rounded-full bg-white" /></span>
        </div>
      </div>
    </Window>
  );
}

export function StaffCardsVisual() {
  return (
    <div className="relative h-[240px] w-full">
      <div className="absolute left-2 top-6 w-[62%] max-w-[250px] -rotate-6 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 p-4 text-white shadow-2xl">
        <div className="flex justify-between text-[9px] font-bold"><span>Balance</span><span className="italic">shopify</span></div>
        <div className="mt-6 h-4 w-6 rounded-sm bg-amber-200/90" />
        <div className="mt-2 text-[11px] font-semibold tracking-[0.14em]">•••• 3081</div>
        <div className="mt-2 flex justify-between text-[8.5px]"><span>MAYA R.</span><span>$1,500 / mo</span></div>
      </div>
      <div className="absolute left-[40%] top-12 w-[62%] max-w-[250px] rotate-3 rounded-xl bg-gradient-to-br from-[#1c1c22] to-[#000] p-4 text-white shadow-2xl ring-1 ring-white/15">
        <div className="flex justify-between text-[9px] font-bold"><span>Balance</span><span className="italic">shopify</span></div>
        <div className="mt-6 h-4 w-6 rounded-sm bg-amber-200/90" />
        <div className="mt-2 text-[11px] font-semibold tracking-[0.14em]">•••• 7742</div>
        <div className="mt-2 flex justify-between text-[8.5px]"><span>JON P.</span><span>$800 / mo</span></div>
      </div>
      <div className="absolute bottom-0 right-2 rounded-full bg-white px-3 py-1.5 text-[9px] font-bold shadow-lg ring-1 ring-black/10">Spend controls per staff</div>
    </div>
  );
}

/* ================= SHIPPING ================= */

export function LabelVisual() {
  return (
    <div className="relative rounded-xl bg-[#c9a876] p-6 shadow-inner" style={{ backgroundImage: 'linear-gradient(120deg,#c9a876,#b08d55)' }}>
      <div className="grain" />
      <div className="mx-auto w-[270px] -rotate-2 rounded-md bg-white p-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-extrabold"><span className="text-[#4d148c]">Fed</span><span className="text-[#ff6600]">Ex</span></span>
          <span className="rounded bg-ink px-2 py-0.5 text-[8px] font-bold text-white">RETURN</span>
        </div>
        <div className="barcode mt-3 h-10 text-black" />
        <div className="mt-1 text-center text-[8px] font-semibold tracking-[0.2em] opacity-60">7946 1302 8854</div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[7.5px] leading-snug">
          <div><b>FROM</b><br />Ron Nee<br />201 E 10th St<br />San Francisco, CA</div>
          <div><b>TO</b><br />MVSE Returns<br />88 Merchant Way<br />Portland, OR</div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-black/20 pt-2">
          <span className="text-[8px] font-bold opacity-60">Pay-on-scan</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[8px] font-bold text-emerald-700">−38% rate</span>
        </div>
      </div>
    </div>
  );
}

export function PackageVisual() {
  return (
    <div className="absolute inset-0 bg-[#e4e1d8]">
      <div className="absolute inset-x-[9%] top-[14%]">
        <Window title="Default package per variant" icon={<Package size={10} className="opacity-60" />}>
          <div className="space-y-1.5 p-3">
            {[['Clementine Deck · 8.25in', 'Deck mailer · 34×9×2'], ['Vangie Beanie', 'Poly mailer · 12×9'], ['Forte Wheels', 'Small box · 6×6×4']].map(([v, p]) => (
              <div key={v} className="flex items-center rounded-lg bg-black/[0.03] px-2.5 py-2 text-[8.5px]">
                <span className="font-semibold">{v}</span>
                <span className="ml-auto flex items-center gap-1 rounded border border-black/10 bg-white px-1.5 py-1 font-bold">{p} <ChevronDown size={8} /></span>
              </div>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}

export function SenderVisual() {
  return (
    <div className="absolute inset-0 bg-[#dfdcd3]">
      <div className="absolute inset-x-[12%] top-[18%]">
        <div className="rounded-md bg-white p-4 shadow-2xl">
          <div className="text-[8px] font-bold uppercase tracking-widest opacity-45">Sender name</div>
          <div className="mt-2 flex items-center rounded-lg border-2 border-violet px-3 py-2 text-[11px] font-semibold">
            MVSE Gifts <span className="caret" />
            <Check size={12} className="ml-auto text-violet" />
          </div>
          <div className="mt-2 text-[8.5px] leading-relaxed opacity-55">Keep gifts discreet and privacy protected — the name on the label is yours to choose.</div>
        </div>
      </div>
    </div>
  );
}

/* ================= DEVELOPER ================= */

export function CodeVisual() {
  const { openDemo } = useApp();
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#0f0f14] ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-[10px] text-white/50">
        <span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono">checkout-kit.ts</span>
        <button onClick={() => openDemo('mcp')} className="ml-auto flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[9px] font-bold text-black hover:scale-105">
          <Play size={9} fill="currentColor" /> Watch Dev MCP
        </button>
      </div>
      <div className="grid gap-0 md:grid-cols-[1.5fr_1fr]">
        <pre className="overflow-x-auto p-5 font-mono text-[11px] leading-[1.8] text-white/85">
          <div><span className="text-fuchsia-400">import</span> {'{ CheckoutKit }'} <span className="text-fuchsia-400">from</span> <span className="text-emerald-300">'@shopify/checkout-kit'</span>;</div>
          <div>&nbsp;</div>
          <div><span className="text-fuchsia-400">const</span> <span className="text-sky-300">kit</span> = <span className="text-fuchsia-400">new</span> <span className="text-amber-300">CheckoutKit</span>({'{'}</div>
          <div>&nbsp;&nbsp;storefront: <span className="text-emerald-300">'mvse.com'</span>,</div>
          <div>&nbsp;&nbsp;render: <span className="text-emerald-300">'popup'</span>,</div>
          <div>{'}'});</div>
          <div>&nbsp;</div>
          <div><span className="text-fuchsia-400">await</span> kit.<span className="text-amber-300">open</span>(cart);</div>
        </pre>
        <div className="border-t border-white/10 p-5 md:border-l md:border-t-0">
          <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">Dev MCP · live validation</div>
          {['Schema · Admin API 2026-01', 'Checkout MCP · connected', '0 errors · production-ready'].map((c) => (
            <div key={c} className="mt-2 flex items-center gap-2 rounded-lg bg-emerald-400/10 px-3 py-2 text-[10px] font-semibold text-emerald-300">
              <Check size={11} /> {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TangleVisual() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#0f0f14] p-6 ring-1 ring-white/10">
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
      <div className="relative flex flex-wrap items-center gap-3">
        {['Import', 'Clean', 'Train', 'Evaluate', 'Ship'].map((n, i) => (
          <div key={n} className="flex items-center gap-3">
            <div className={`rounded-lg px-4 py-3 text-[11px] font-bold ring-1 ${i === 2 ? 'bg-violet/20 text-violet-300 ring-violet/40' : 'bg-white/[0.06] text-white/80 ring-white/10'}`}>
              {n}
            </div>
            {i < 4 && <ArrowUpRight size={13} className="rotate-45 text-white/30" />}
          </div>
        ))}
      </div>
      <div className="relative mt-4 text-[10px] text-white/45">Tangle — open-source ML pipelines with a visual editor. Drag, connect, experiment.</div>
    </div>
  );
}