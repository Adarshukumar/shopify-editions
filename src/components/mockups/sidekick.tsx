// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { ArrowUpDown, Check, Crop, FileText, Image as ImageIcon, ListChecks, Mic, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, Workflow, Zap } from 'lucide-react';
import { APP_PROMPTS, SKILLS } from '../../data/editions';
import { useApp } from '../../lib/app-context';
import { BlurRows, Phone, PromptBar, Scaled, SidekickGlyph, StatCard, Window } from './shared';

/* ---------------- Pulse ---------------- */

export function PulseFloating() {
  return (
    <Scaled width={900} height={470}>
      <img src="/img/deck.webp" alt="Skateboard deck" className="float-y-slow absolute left-[40px] top-[30px] w-[170px] -rotate-[32deg] drop-shadow-2xl" />
      <div className="absolute left-[168px] top-[168px] flex items-center gap-1.5 rounded-full bg-emerald-300 px-3 py-1 text-[11px] font-bold text-emerald-950 shadow-lg">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" /> Paid
      </div>
      <div className="float-y absolute left-[300px] top-[80px] w-[330px] rounded-xl bg-white shadow-2xl ring-1 ring-black/5">
        <div className="flex items-center px-4 py-3 text-[12px] font-bold">
          <span className="mr-1.5 text-violet">&#9678;</span> Pulse
          <span className="ml-auto rounded-full bg-black/5 px-2 py-0.5 text-[9px] font-semibold opacity-60">New</span>
        </div>
        <div className="pulse-rings relative mx-4 mb-4 h-[220px] overflow-hidden rounded-lg" />
      </div>
      <StatCard label="Total sales" value="$189,657.98" delta="1%" className="absolute right-[30px] top-[24px] w-[215px]" />
      <div className="absolute right-[14px] top-[168px] w-[240px] rounded-lg bg-white/85 p-3 opacity-95 shadow-xl ring-1 ring-black/5 backdrop-blur-[1.5px]">
        <div className="text-[9px] font-bold opacity-60">Sales by product</div>
        {[['Clementine Skateboard Deck', '$12,480', 84], ['MVSE Vangie Beanie', '$8,220', 62], ['Forte Skateboard Wheels', '$6,140', 46]].map(([n, v, w]) => (
          <div key={n as string} className="mt-2">
            <div className="flex justify-between text-[8px] opacity-70"><span>{n}</span><span className="font-bold">{v}</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-sky-400" style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
      <img src="/img/wheels.webp" alt="Skateboard wheels" className="float-y absolute bottom-[-30px] right-[150px] w-[130px] drop-shadow-xl" />
    </Scaled>
  );
}

export function PulseAdmin() {
  return (
    <div>
      {/* AdminFrame injected via children pattern in chapters; this is the page body */}
      <div className="p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold"><span className="text-violet">&#9678;</span> Pulse</div>
          <span className="rounded-full bg-violet/10 px-2.5 py-1 text-[9px] font-bold text-violet">3 next actions</span>
        </div>
        <h2 className="mt-4 max-w-[440px] text-[27px] font-bold leading-[1.12] tracking-tight">New year momentum: convert, bundle, and scale</h2>
        <div className="mt-1 text-[9px] opacity-50">Week of Dec 10</div>
        <div className="pulse-rings relative mt-3 h-[185px] overflow-hidden rounded-lg" />
        <h3 className="mt-4 text-[14px] font-bold tracking-tight">A/B test a free shipping threshold to lift average order value</h3>
        <p className="mt-2 max-w-[590px] text-[10.5px] leading-[1.6] opacity-75">
          Your discounted orders already outperform full-price, showing that customers respond to incentives. With a 65.2% margin, you could test a free
          shipping threshold to raise AOV without a major hit to shipping costs. Consider A/B testing a $175 threshold for 2&ndash;4 weeks and adding cart
          messaging like &ldquo;Add $X more for free shipping.&rdquo;
        </p>
      </div>
    </div>
  );
}

export function PulseConversations() {
  return (
    <>
      <div className="mt-3 px-2 text-[8.5px] font-semibold uppercase tracking-wide text-black/40">Sidekick conversations &rsaquo;</div>
      {['Pulse: New year momentum', 'Build staff onboarding app', 'Discounts for email campaign'].map((c, i) => (
        <div key={c} className={`truncate rounded-md px-2 py-[5px] text-[9.5px] ${i === 0 ? 'bg-violet/10 font-bold text-violet' : 'text-black/70'}`}>{c}</div>
      ))}
    </>
  );
}

/* ---------------- Custom app generation cloud ---------------- */

const SHARP = [
  { x: 60, y: 84, r: -2 },
  { x: 348, y: 26, r: 1.5 },
  { x: 610, y: 150, r: -1 },
  { x: 170, y: 268, r: 2 },
  { x: 520, y: 320, r: -1.5 },
];
const GHOSTS = [
  { x: 20, y: 20, w: 190, h: 54 }, { x: 250, y: 130, w: 150, h: 44 }, { x: 480, y: 60, w: 170, h: 50 },
  { x: 740, y: 40, w: 150, h: 60 }, { x: 40, y: 190, w: 160, h: 46 }, { x: 420, y: 210, w: 180, h: 52 },
  { x: 700, y: 280, w: 170, h: 48 }, { x: 80, y: 360, w: 180, h: 50 }, { x: 320, y: 380, w: 150, h: 42 },
  { x: 760, y: 380, w: 130, h: 44 }, { x: 620, y: 20, w: 90, h: 30 }, { x: 240, y: 20, w: 80, h: 26 },
];

export function PromptCloud() {
  const { openDemo } = useApp();
  return (
    <Scaled width={900} height={460}>
      {GHOSTS.map((g, i) => (
        <div
          key={i}
          className="float-y absolute rounded-lg bg-white/70 p-2.5 opacity-70 blur-[2.5px]"
          style={{ left: g.x, top: g.y, width: g.w, height: g.h, animationDelay: `${i * 0.7}s` }}
        >
          <div className="h-2 w-4/5 rounded-full bg-black/10" />
          <div className="mt-1.5 h-2 w-3/5 rounded-full bg-black/[0.07]" />
        </div>
      ))}
      {APP_PROMPTS.map((p, i) => {
        const pos = SHARP[i];
        const hot = i === 2;
        return (
          <button
            key={p}
            onClick={() => openDemo('sidekick', p)}
            className={`float-y absolute w-[252px] rounded-lg bg-white p-3 text-left transition-transform hover:scale-[1.04] ${
              hot ? 'shadow-[0_0_44px_rgba(124,58,237,0.45)] ring-2 ring-violet-bright/70' : 'shadow-xl ring-1 ring-black/5'
            }`}
            style={{ left: pos.x, top: pos.y, transform: `rotate(${pos.r}deg)`, animationDelay: `${i * 0.9}s` }}
          >
            <span className="block text-[11px] font-medium leading-snug text-ink">{p}</span>
            <span className="mt-2.5 flex items-center">
              <SidekickGlyph />
              <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-violet-bright text-white">
                <Plus size={10} strokeWidth={3} className="rotate-45" />
              </span>
            </span>
          </button>
        );
      })}
    </Scaled>
  );
}

/* ---------------- Flow ---------------- */

export function FlowVisual() {
  return (
    <Scaled width={900} height={440}>
      <div
        className="absolute inset-x-0 top-[26px] h-[400px] rounded-xl"
        style={{ background: '#ece6f7', backgroundImage: 'radial-gradient(rgba(124,58,237,0.22) 1px, transparent 1px)', backgroundSize: '15px 15px' }}
      />
      <div className="absolute left-[240px] top-[86px] w-[410px]">
        <Window title="Email alert for low inventory (below 5)" icon={<Workflow size={11} className="text-fuchsia-500" />}>
          <div className="p-4">
            <p className="text-[10px] leading-[1.55] opacity-80">
              I&rsquo;ll create a workflow that monitors inventory levels and emails you when any product variant drops below 5 for the first time.
            </p>
            <div className="mt-3 flex items-center gap-1.5 border-t border-black/5 pt-3 text-[10px] font-bold">
              <Zap size={11} className="text-amber-500" /> Workflow
            </div>
            <ol className="mt-2 space-y-2">
              {[
                ['Trigger:', 'Monitors inventory changes for all product variants in your store.'],
                ['Condition:', 'Checks if inventory drops below 5 for the first time (current inventory is less than 5 AND previous inventory was 5 or more).'],
                ['Action:', 'Sends you an email with details including the product name, variant, current inventory level, previous inventory level, and SKU.'],
              ].map(([b, t], i) => (
                <li key={b} className="flex gap-2 text-[9.5px] leading-[1.5]">
                  <span className="opacity-45">{i + 1}.</span>
                  <span><b>{b}</b> {t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Window>
      </div>
      <div className="float-y absolute right-[24px] top-0 w-[258px]">
        <PromptBar text="Create a workflow to email me when inventory for any variant drops below 5 for the first time" />
      </div>
    </Scaled>
  );
}

/* ---------------- analytics + segmentation cards ---------------- */

export function AnalyticsCard() {
  return (
    <div className="absolute inset-0">
      <img src="/img/botanical.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-black/15" />
      <div className="absolute left-[12%] right-[12%] top-[13%]">
        <Window title="New exploration" icon={<FileText size={11} className="text-violet" />}>
          <div className="p-3">
            <div className="flex gap-1.5">
              {['Last 90 days', 'Net sales', 'By product'].map((c) => (
                <span key={c} className="rounded bg-black/[0.05] px-1.5 py-0.5 text-[7.5px] font-semibold opacity-70">{c}</span>
              ))}
            </div>
            <BlurRows rows={4} className="mt-3" />
            <div className="mt-3 h-9 rounded bg-gradient-to-r from-violet/15 to-fuchsia-400/15" />
          </div>
        </Window>
      </div>
      <div className="absolute left-[6%] right-[6%] top-[56%]">
        <PromptBar text="Show me high value products in the past three months" />
      </div>
    </div>
  );
}

export function SegmentCard() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(140deg,#7ba05b,#42603a)' }}>
      <div className="grain" />
      <div className="absolute left-[12%] right-[12%] top-[13%]">
        <Window title="New segment" icon={<FileText size={11} className="text-emerald-600" />}>
          <div className="p-3">
            <div className="flex items-baseline gap-2 text-[9px]">
              <span className="text-[11px] font-bold">18,983 customers</span>
              <span className="opacity-55">100% of customer base</span>
            </div>
            <BlurRows rows={4} className="mt-3" />
          </div>
          <div className="flex items-center border-t border-black/5 px-3 py-2 text-[8.5px] opacity-70">
            Showing 50 of 3,178 customers <ArrowUpDown size={9} className="ml-auto" />
          </div>
        </Window>
      </div>
      <div className="absolute left-[6%] right-[6%] top-[56%]">
        <PromptBar text="Show customers subscribed to marketing with no purchases" />
      </div>
    </div>
  );
}

/* ---------------- theme preview ---------------- */

const PRODUCTS = [
  { img: '/img/deck.webp', name: 'Yo Gro Skateboard Deck', price: '$70.00', filter: '' },
  { img: '/img/beanie.webp', name: 'MVSE Vangie Beanie', price: '$28.00', filter: '' },
  { img: '/img/deck.webp', name: 'Clementine Skateboard Deck', price: '$65.00', filter: 'hue-rotate-[120deg]' },
  { img: '/img/wheels.webp', name: 'MVSE Forte Skateboard Wheels', price: '$40.00', filter: '' },
  { img: '/img/deck.webp', name: 'Freedom Skateboard Deck', price: '$80.00', filter: 'hue-rotate-[230deg]' },
];

export function Storefront() {
  return (
    <div className="overflow-hidden rounded-md bg-white shadow-2xl ring-1 ring-black/10">
      <div className="relative flex items-center bg-[#0f3a3f] px-5 py-3 text-white">
        <div className="flex gap-4 text-[8px] font-semibold tracking-[0.18em]">
          <span>ALL</span><span>APPAREL</span><span>SKATE</span>
        </div>
        <span className="font-gothic absolute left-1/2 -translate-x-1/2 text-[17px]">mvse</span>
        <div className="ml-auto flex gap-3"><Search size={12} /><ShoppingBag size={12} /></div>
      </div>
      <div className="relative h-[300px]">
        <img src="/img/skater.jpg" alt="Skater carving a bowl" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute left-8 top-1/2 -translate-y-1/2">
          <div className="text-[8px] font-semibold tracking-[0.24em] text-white/85">SPRING 26 LOOKBOOK</div>
          <div className="mt-2 text-[34px] font-extrabold leading-[1.02] tracking-tight text-white">PUSHING<br />BOUNDARIES</div>
          <button className="mt-4 border border-white/90 px-4 py-1.5 text-[8px] font-semibold tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black">SHOP NOW</button>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-3 p-5">
        {PRODUCTS.map((p) => (
          <div key={p.name}>
            <div className="flex h-[110px] items-center justify-center">
              <img src={p.img} alt={p.name} className={`max-h-full object-contain ${p.filter}`} loading="lazy" />
            </div>
            <div className="mt-2 text-[7.5px] font-semibold leading-tight">{p.name}</div>
            <div className="text-[7.5px] opacity-50">{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThemePreview() {
  return (
    <Scaled width={900} height={660}>
      <svg className="ring-spin absolute right-[10px] top-[-10px] h-[150px] w-[150px] text-violet/40" viewBox="0 0 150 150" fill="none" stroke="currentColor">
        <circle cx="75" cy="75" r="70" /><circle cx="75" cy="75" r="46" /><circle cx="75" cy="75" r="22" />
        <path d="M75 65v20M65 75h20" strokeWidth="1.4" />
      </svg>
      <svg className="absolute left-[-20px] top-[240px] h-[120px] w-[120px] text-violet/35" viewBox="0 0 120 120" fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="55" /><circle cx="60" cy="60" r="32" /><path d="M60 52v16M52 60h16" strokeWidth="1.4" />
      </svg>
      <svg className="absolute bottom-[30px] right-[-14px] h-[130px] w-[130px] text-violet/35" viewBox="0 0 130 130" fill="none" stroke="currentColor">
        <circle cx="65" cy="65" r="60" /><circle cx="65" cy="65" r="36" /><path d="M65 57v16M57 65h16" strokeWidth="1.4" />
      </svg>
      <div className="absolute left-[60px] top-[36px] w-[780px]">
        <Storefront />
      </div>
    </Scaled>
  );
}

/* ---------------- photo / mobile / email cards ---------------- */

export function PhotoCard() {
  return (
    <div className="absolute inset-0">
      <img src="/img/model.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-[11%] overflow-hidden rounded-lg border-[3px] border-white/40 shadow-[0_0_54px_rgba(139,92,246,0.6)]">
        <img src="/img/model.jpg" alt="Model in olive hoodie" className="h-full w-full scale-110 object-cover" loading="lazy" />
      </div>
      <div className="absolute left-[6%] right-[6%] top-[47%]">
        <PromptBar text="Show this model sitting at a skatepark" />
      </div>
    </div>
  );
}

export function MobileEditorCard() {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#75935c,#3d5731)' }}>
      <div className="grain" />
      <Phone className="absolute left-1/2 top-[7%] h-[88%] w-[62%] -translate-x-1/2">
        <div className="flex h-full flex-col bg-[#efefef] pt-8">
          <div className="flex items-center justify-between px-3 text-[7.5px]">
            <span className="opacity-60">Cancel</span>
            <span className="truncate px-1 font-semibold">Clementine Skateboard Deck</span>
            <span className="font-bold">Done</span>
          </div>
          <div className="mx-3 mt-2 flex h-[52%] items-center justify-center rounded-md bg-[#d9d9d9]">
            <img src="/img/deck.webp" alt="Deck being edited" className="h-[92%] object-contain" loading="lazy" />
          </div>
          <div className="mx-3 mt-2 rounded-full bg-black/[0.06] px-2.5 py-1.5 text-[7px] opacity-60">Describe your changes</div>
          <div className="mt-auto grid grid-cols-4 gap-1 border-t border-black/10 bg-white px-2 py-2 text-center text-[6.5px] font-medium">
            {[[Sparkles, 'Generate'], [Crop, 'Crop'], [ImageIcon, 'Background'], [SlidersHorizontal, 'Adjust']].map(([Icon, l]) => {
              const I = Icon as typeof Crop;
              return <div key={l as string} className="flex flex-col items-center gap-0.5"><I size={10} className="opacity-70" />{l as string}</div>;
            })}
          </div>
        </div>
      </Phone>
    </div>
  );
}

export function EmailCard() {
  const { openDemo } = useApp();
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#93265f,#471039)' }}>
      <div className="grain" />
      <div className="absolute inset-x-[10%] bottom-[8%] top-[6%] overflow-hidden rounded-lg bg-gradient-to-b from-[#f7dcef] to-[#c9aede] shadow-2xl">
        <div className="p-3"><BlurRows rows={3} /></div>
        <div className="font-gothic mt-1 text-center text-[15px] text-[#4c3358]">mvse</div>
        <div className="mt-5 px-3 text-center text-[10px] font-extrabold tracking-[0.06em] text-[#6b6b62]">
          WHEREVER YOU ROLL,<br />SHIPPING&rsquo;S FREE
        </div>
        <div className="mt-4 px-4"><BlurRows rows={3} /></div>
      </div>
      <button
        onClick={() => openDemo('sidekick', 'Give the email a dark background with bold green type')}
        className="absolute inset-x-[4%] top-[37%] rounded-xl bg-white p-3 text-left shadow-2xl transition-transform hover:scale-[1.02]"
      >
        <span className="block text-[10px] font-semibold leading-snug text-ink">Give the email a dark background with bold green type</span>
        <span className="mt-2 flex items-center gap-2">
          <SidekickGlyph />
          <Plus size={11} className="ml-auto opacity-45" />
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-bright text-white"><Plus size={9} strokeWidth={3} className="rotate-45" /></span>
        </span>
      </button>
    </div>
  );
}

/* ---------------- skills cloud ---------------- */

const SKILL_POS = [
  { x: 5, y: 6 }, { x: 22, y: 4 }, { x: 57, y: 3 }, { x: 81, y: 7 },
  { x: 11, y: 24 }, { x: 39, y: 22 }, { x: 64, y: 26 }, { x: 85, y: 24 },
  { x: 3, y: 44 }, { x: 25, y: 46 }, { x: 51, y: 42 }, { x: 77, y: 46 },
  { x: 9, y: 64 }, { x: 33, y: 66 }, { x: 59, y: 62 }, { x: 83, y: 64 },
  { x: 15, y: 84 }, { x: 41, y: 86 }, { x: 63, y: 84 }, { x: 85, y: 82 },
];

export function SkillsCloud() {
  const { openDemo } = useApp();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <div className="relative h-[440px] w-full md:h-[470px]">
      {SKILLS.map((s, i) => {
        const pos = SKILL_POS[i];
        const base = i % 3 === 0 ? 0.9 : i % 3 === 1 ? 0.42 : 0.62;
        const x = isMobile ? Math.min(pos.x, 58) : pos.x;
        const rightSide = x > 62;
        return (
          <div key={s.cmd} className="group absolute" style={{ left: `${x}%`, top: `${pos.y}%` }}>
            <button
              onClick={() => openDemo('sidekick', s.desc)}
              className="relative whitespace-nowrap font-serif text-[13px] leading-none text-ink transition-all group-hover:opacity-100 md:text-[clamp(15px,1.9vw,24px)]"
              style={{ opacity: base }}
            >
              {s.cmd}
              <span className="absolute -right-4 -top-2.5 rounded-full bg-violet-bright px-1.5 py-[1.5px] font-sans text-[8px] font-bold text-white shadow">
                &#8593; {s.votes}
              </span>
            </button>
            <div className={`pointer-events-none absolute top-[calc(100%+8px)] z-20 hidden w-[250px] rounded-md bg-ink p-3.5 text-white shadow-2xl group-hover:block ${rightSide ? 'right-0' : 'left-0'}`}>
              <div className="font-serif text-[17px] leading-none">{s.cmd}</div>
              <div className="mt-1.5 text-[10px] leading-[1.5] opacity-80">{s.desc}</div>
              <div className="mt-2.5 flex items-center gap-1.5 text-[9px] font-bold text-violet-300">
                <Sparkles size={10} /> Try it with Sidekick
              </div>
            </div>
          </div>
        );
      })}
      <Sparkles size={13} className="absolute bottom-[2%] left-[2%] text-ink/40" />
    </div>
  );
}

/* ---------------- task + voice cards ---------------- */

export function TaskCard() {
  const tasks: [string, 'done' | 'active' | 'todo'][] = [
    ['Create the collection', 'done'],
    ['Write collection description', 'done'],
    ['Add products to this collection one by one', 'active'],
    ['Publish to Online Store', 'todo'],
  ];
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg,#96662f,#5c3c1d)' }}>
      <div className="grain" />
      <img src="/img/beanie.webp" alt="" className="absolute right-[4%] top-[6%] w-[42%] rotate-6 drop-shadow-2xl" loading="lazy" />
      <img src="/img/wheels.webp" alt="" className="absolute bottom-[4%] right-[26%] w-[34%] drop-shadow-xl" loading="lazy" />
      <div className="absolute left-[7%] top-[16%] w-[64%]">
        <Window title="Get started" icon={<ListChecks size={11} className="text-violet" />}>
          <div className="space-y-2.5 p-3.5">
            {tasks.map(([label, state]) => (
              <div key={label} className={`flex items-center gap-2 text-[9.5px] leading-tight ${state === 'active' ? 'font-bold' : ''} ${state === 'todo' ? 'opacity-50' : ''}`}>
                <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border ${state === 'done' ? 'border-violet bg-violet text-white' : state === 'active' ? 'border-violet' : 'border-black/25'}`}>
                  {state === 'done' && <Check size={8} strokeWidth={3.5} />}
                </span>
                {label}
              </div>
            ))}
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-black/[0.06]">
              <div className="h-full w-1/2 rounded-full bg-violet" />
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

export function VoiceCard() {
  return (
    <div className="absolute inset-0">
      <img src="/img/flowers.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      <Phone className="absolute left-1/2 top-[6%] h-[90%] w-[58%] -translate-x-1/2">
        <div className="flex h-full flex-col items-center bg-white/95 pt-9 text-center">
          <div className="text-[8px] font-medium opacity-55">Wednesday, Dec 17</div>
          <div className="text-[26px] font-bold tracking-tight">9:41</div>
          <div className="orb-pulse mt-5 h-14 w-14 rounded-full bg-gradient-to-br from-violet-bright to-fuchsia-500 shadow-[0_0_44px_rgba(124,58,237,0.65)]" />
          <div className="mt-3 text-[8px] font-semibold uppercase tracking-[0.18em] opacity-50">Listening&hellip;</div>
          <div className="mt-2 px-5 text-[9.5px] font-medium leading-snug">&ldquo;Show me today&rsquo;s sales so far&rdquo;</div>
          <div className="mt-auto mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white"><Mic size={12} /></div>
        </div>
      </Phone>
    </div>
  );
}