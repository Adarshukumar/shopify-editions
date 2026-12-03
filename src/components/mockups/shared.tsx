// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, BarChart3, Bell, FileText, Globe, Home, Megaphone, Percent, Search, Settings, ShoppingBag, Sparkles, Store, Tag, Users, Wallet, type LucideIcon } from 'lucide-react';
import { BagIcon } from '../Chrome';
import { useApp } from '../../lib/app-context';

/* scales a fixed-design-size mockup to its container width */
export function Scaled({ width, height, children, className = '' }: { width: number; height: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / width));
    ro.observe(el);
    setScale(el.clientWidth / width);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ height: Math.round(height * scale) }}>
      <div className="absolute left-0 top-0" style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        {children}
      </div>
    </div>
  );
}

export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[30px] border-[5px] border-[#1c1c1e] bg-white shadow-2xl transition-transform duration-300 hover:scale-[1.02] ${className}`}>
      <div className="absolute left-1/2 top-[7px] z-10 h-[15px] w-[62px] -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full w-full overflow-hidden rounded-[24px]">{children}</div>
    </div>
  );
}

export function Window({ title, icon, children, className = '', dark = false, right }: { title?: ReactNode; icon?: ReactNode; children: ReactNode; className?: string; dark?: boolean; right?: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-lg shadow-xl ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl ${dark ? 'bg-[#17171a] text-white ring-white/10 hover:ring-brand/40' : 'bg-white text-ink ring-black/10 hover:ring-brand/30'} ${className}`}>
      {title !== undefined && (
        <div className={`flex items-center gap-1.5 border-b px-3 py-2 text-[10px] font-semibold ${dark ? 'border-white/10 bg-white/5' : 'border-black/5 bg-black/[0.03]'}`}>
          {icon}
          <span className="truncate">{title}</span>
          {right && <span className="ml-auto flex items-center gap-1">{right}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

export function SidekickGlyph({ className = '' }: { className?: string }) {
  return (
    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-bright to-fuchsia-500 text-white ${className}`}>
      <Sparkles size={10} />
    </span>
  );
}

export function PromptBar({ text, className = '', onClick }: { text: string; className?: string; onClick?: () => void }) {
  const { openDemo } = useApp();
  return (
    <button
      onClick={onClick ?? (() => openDemo('sidekick', text))}
      className={`flex w-full items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-left shadow-[0_10px_36px_rgba(0,0,0,0.22)] ring-1 ring-black/5 transition-transform hover:scale-[1.015] ${className}`}
    >
      <SidekickGlyph />
      <span className="flex-1 text-[11px] font-medium leading-snug text-ink">{text}</span>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-bright text-white">
        <ArrowUp size={12} strokeWidth={2.6} />
      </span>
    </button>
  );
}

export function BlurRows({ rows = 4, className = '' }: { rows?: number; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`} aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="h-2.5 rounded-full bg-black/[0.07]" style={{ width: `${55 + ((i * 23) % 30)}%` }} />
          <div className="ml-auto h-2.5 w-10 rounded-full bg-black/[0.05]" />
        </div>
      ))}
    </div>
  );
}

const NAV: { label: string; icon: LucideIcon; badge?: string }[] = [
  { label: 'Home', icon: Home },
  { label: 'Orders', icon: ShoppingBag, badge: '15' },
  { label: 'Products', icon: Tag },
  { label: 'Customers', icon: Users },
  { label: 'Marketing', icon: Megaphone },
  { label: 'Discounts', icon: Percent },
  { label: 'Content', icon: FileText },
  { label: 'Markets', icon: Globe },
  { label: 'Finances', icon: Wallet },
  { label: 'Analytics', icon: BarChart3 },
];

export function AdminFrame({ children, active = 'Analytics', extraNav, className = '' }: { children: ReactNode; active?: string; extraNav?: ReactNode; className?: string }) {
  return (
    <Scaled width={920} height={560} className={className}>
      <div className="flex h-[560px] w-[920px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10">
        <div className="flex h-11 shrink-0 items-center gap-3 bg-[#1a1a1a] px-3">
          <BagIcon className="h-4 w-4 text-white" />
          <div className="mx-auto flex w-[400px] items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-[10px] text-white/55">
            <Search size={11} /> Search
            <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[8px]">&#8984; K</span>
          </div>
          <Store size={13} className="text-white/70" />
          <Bell size={13} className="text-white/70" />
          <span className="flex h-6 w-6 items-center justify-center rounded bg-emerald-200/90 text-[7px] font-extrabold text-emerald-900">M</span>
          <span className="text-[9px] font-semibold text-white/85">MVSE</span>
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex w-[180px] shrink-0 flex-col border-r border-black/5 bg-[#f1f1f1] p-2 text-[10px]">
            {NAV.map((n) => (
              <div key={n.label} className={`flex items-center gap-2 rounded-md px-2 py-[5px] ${active === n.label ? 'bg-black/[0.08] font-bold' : 'text-black/70'}`}>
                <n.icon size={11} className="shrink-0 opacity-70" />
                {n.label}
                {n.badge && <span className="ml-auto rounded bg-black/10 px-1 text-[8px] font-bold">{n.badge}</span>}
              </div>
            ))}
            <div className="mt-3 px-2 text-[8.5px] font-semibold uppercase tracking-wide text-black/40">Sales channels</div>
            {[['Online Store', Globe], ['Point of Sale', Store], ['Shop', ShoppingBag]].map(([label, Icon]) => {
              const I = Icon as typeof Globe;
              return (
                <div key={label as string} className="flex items-center gap-2 rounded-md px-2 py-[5px] text-black/70">
                  <I size={11} className="opacity-70" /> {label as string}
                </div>
              );
            })}
            {extraNav}
            <div className="mt-auto flex items-center gap-2 rounded-md px-2 py-[5px] text-black/70">
              <Settings size={11} className="opacity-70" /> Settings
            </div>
          </div>
          <div className="min-w-0 flex-1 overflow-hidden bg-white">{children}</div>
        </div>
      </div>
    </Scaled>
  );
}

export function StatCard({ label, value, delta, className = '' }: { label: string; value: string; delta?: string; className?: string }) {
  return (
    <div className={`rounded-lg bg-white p-3 shadow-xl ring-1 ring-black/5 ${className}`}>
      <div className="text-[9px] font-medium opacity-55">{label}</div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span className="text-[16px] font-bold tracking-tight">{value}</span>
        {delta && <span className="text-[10px] font-bold text-emerald-600">&#8599; {delta}</span>}
      </div>
    </div>
  );
}
