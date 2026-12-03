// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { CHAPTERS, DEV_GROUPS, HUB_SPECS, IMPROVEMENTS, feature } from '../data/editions';
import { useApp } from '../lib/app-context';
import { BackToNav, Card, CardGrid, Cream, FeatureBlock, FeatureCopy, Improvements, OrnateHeading } from './Cream';
import { ChapterHero, Ornate, PlayButton, SceneBlock, TornEdge } from './Scene';
import { AdminFrame } from './mockups/shared';
import { ContributionStrip } from './Developer';
import {
  AnalyticsCard, EmailCard, FlowVisual, MobileEditorCard, PhotoCard, PromptCloud, PulseAdmin,
  PulseConversations, PulseFloating, SegmentCard, SkillsCloud, TaskCard, ThemePreview, VoiceCard,
} from './mockups/sidekick';
import {
  ACHVisual, AgenticChannels, AgenticPhone, BalanceVisual, BrowserMockup, CapitalVisual, CheckoutEditorVisual,
  CodeVisual, CollectiveVisual, CustomPagesVisual, DealsFeedCard, DynamicStorefrontCard, FormsVisual, HeatmapVisual,
  KnowledgeBase, LabelVisual, MessagingPhoneCard, MobileThemeVisual, PackageVisual, PaymentRequestsVisual,
  POSEditorVisual, QuickCountCard, QuickSaleVisual, RolloutsMockup, ScannerVisual, SegmentTemplatesVisual,
  SenderVisual, ShoppableVideoCard, ShopButtonVisual, ShopChannelCard, SimGymMockup, StaffCardsVisual,
  SubscriptionsPOSVisual, TangleVisual, ThemeEditorVisual, TinkerVideo, TransfersVisual, UberDirectCard, WatchVisual, WordPressVisual,
} from './mockups/chapters';

const ch = (id: string) => CHAPTERS.find((c) => c.id === id)!;

/* I — SIDEKICK */
export function SidekickChapter() {
  return (
    <section id="sidekick" data-chapter="sidekick">
      <ChapterHero chapter={ch('sidekick')} demo="sidekick" mobilePos="72% center" />
      <Cream>
        <OrnateHeading text="Insights, proactively delivered" />
        <FeatureBlock f={feature('sidekick', 'smart-suggestions')} visual={<PulseFloating />} className="mt-12" />
        <div className="mt-4">
          <AdminFrame active="Analytics" extraNav={<PulseConversations />}>
            <PulseAdmin />
          </AdminFrame>
        </div>

        <OrnateHeading text="Complexity, delegated" className="mt-28" />
        <FeatureBlock f={feature('sidekick', 'custom-app-generation')} visual={<PromptCloud />} className="mt-12" />
        <FeatureBlock f={feature('sidekick', 'workflow-automations')} split visual={<FlowVisual />} className="mt-24" />
        <CardGrid className="mt-24">
          <Card visual={<AnalyticsCard />} f={feature('sidekick', 'custom-analytics-reports')} />
          <Card visual={<SegmentCard />} f={feature('sidekick', 'segmentation-support')} />
        </CardGrid>

        <OrnateHeading text="Designs, refined" className="mt-28" />
        <FeatureBlock f={feature('sidekick', 'generate-theme-edits')} visual={<ThemePreview />} className="mt-12" />
        <div className="mt-24 grid gap-6 md:grid-cols-[2fr_1fr_1fr]">
          <Card visual={<PhotoCard />} f={feature('sidekick', 'studio-quality-photos')} ratio="aspect-[4/3]" />
          <Card visual={<MobileEditorCard />} f={feature('sidekick', 'mobile-image-editor')} ratio="aspect-[3/5]" />
          <Card visual={<EmailCard />} f={feature('sidekick', 'email-editing')} ratio="aspect-[3/5]" />
        </div>

        <OrnateHeading text="Tedious tasks, simplified" className="mt-28" />
        <FeatureBlock f={feature('sidekick', 'shortcuts-for-prompts')} visual={<SkillsCloud />} className="mt-12" />
        <CardGrid className="mt-20">
          <Card visual={<TaskCard />} f={feature('sidekick', 'multi-step-task-completion')} />
          <Card visual={<VoiceCard />} f={feature('sidekick', 'voice-powered-mobile-chat')} />
        </CardGrid>

        <Improvements chapter="sidekick" className="mt-24" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* II — AGENTIC */
export function AgenticChapter() {
  return (
    <section id="agentic" data-chapter="agentic">
      <ChapterHero chapter={ch('agentic')} tornTop mobilePos="32% center" />
      <SceneBlock image="/img/agentic.jpg" height="190vh" position="center 30%" mobilePos="30% center">
        <div className="absolute left-[6%] top-[10%] max-w-[560px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('agentic', 'agentic-storefronts')} dark big />
        </div>
        <div className="float-y absolute right-[5%] top-[8%] hidden xl:block">
          <AgenticPhone />
        </div>
        <div className="absolute inset-x-[6%] top-[44%] lg:left-[24%] lg:right-[8%]">
          <KnowledgeBase />
        </div>
      </SceneBlock>
      <Cream>
        <FeatureBlock f={feature('agentic', 'agentic-storefronts-setup')} big visual={<AgenticChannels />} />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* III — ONLINE */
export function OnlineChapter() {
  const { openDemo } = useApp();
  return (
    <section id="online" data-chapter="online">
      <ChapterHero chapter={ch('online')} tornTop mobilePos="62% center" />
      <Cream>
        <FeatureBlock f={feature('online', 'rollouts')} big visual={<RolloutsMockup />} />
        <FeatureBlock f={feature('online', 'simgym')} big visual={<SimGymMockup />} className="mt-24" />
        <CardGrid cols={3} className="mt-24">
          <Card visual={<ThemeEditorVisual />} f={feature('online', 'theme-editor-store-details')} />
          <Card visual={<MobileThemeVisual />} f={feature('online', 'theme-generation-mobile')} />
          <Card visual={<WordPressVisual />} f={feature('online', 'sell-on-wordpress')} />
        </CardGrid>
        <Improvements chapter="online" className="mt-24" />
        <BackToNav />
      </Cream>
      <SceneBlock image="/img/developer.jpg" height="170vh" tornTop mobilePos="50% center">
        <div className="absolute left-[6%] top-[14%] max-w-[560px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('online', 'tinker')} dark big />
          <PlayButton className="mt-6" onClick={() => openDemo('tinker')} />
        </div>
        <div className="absolute inset-x-[6%] bottom-[6%] top-[52%] lg:left-[24%] lg:right-[10%]">
          <TinkerVideo />
        </div>
      </SceneBlock>
    </section>
  );
}

/* IV — RETAIL */
export function RetailChapter() {
  return (
    <section id="retail" data-chapter="retail">
      <ChapterHero chapter={ch('retail')} mobilePos="62% center" />
      <SceneBlock image="/img/retail-counter.jpg" height="170vh" mobilePos="60% center">
        <div className="absolute left-[6%] top-[12%] max-w-[520px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('retail', 'pos-hub')} dark big />
        </div>
        <img src="/img/hub.webp" alt="POS Hub" className="float-y absolute right-[8%] top-[26%] hidden w-[240px] drop-shadow-2xl md:block md:w-[300px]" loading="lazy" />
        <div className="absolute left-[6%] top-[62%] max-w-[520px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('retail', 'connections')} dark big />
        </div>
      </SceneBlock>
      <SceneBlock image="/img/fresco.jpg" height="170vh" mobilePos="62% center">
        <div className="absolute left-[6%] top-[10%] max-w-[460px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('retail', 'processing-power')} dark big />
          <div className="mt-7 space-y-3.5">
            {HUB_SPECS.map((s) => (
              <div key={s.tag} className="flex gap-3 text-white">
                <span className="w-16 shrink-0 pt-0.5 text-[8.5px] font-bold uppercase tracking-[0.14em] opacity-60">{s.tag}</span>
                <span className="scene-text-shadow text-[11.5px] font-semibold leading-snug">{s.text}</span>
              </div>
            ))}
          </div>
        </div>
        <img src="/img/hub.webp" alt="POS Hub internals" className="float-y-slow absolute right-[6%] top-[22%] hidden w-[260px] rotate-12 drop-shadow-2xl md:block md:w-[380px]" loading="lazy" />
      </SceneBlock>
      <Cream>
        <CardGrid cols={3}>
          <Card visual={<QuickCountCard />} f={feature('retail', 'quick-count')} />
          <Card visual={<POSEditorVisual />} f={feature('retail', 'pos-customization')} />
          <Card visual={<UberDirectCard />} f={feature('retail', 'uber-direct')} />
        </CardGrid>
        <CardGrid className="mt-16">
          <Card visual={<ScannerVisual />} f={feature('retail', 'pos-scanners')} />
          <Card visual={<SubscriptionsPOSVisual />} f={feature('retail', 'subscriptions-pos')} />
        </CardGrid>
        <Improvements chapter="retail" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* V — MARKETING */
export function MarketingChapter() {
  const { openDemo } = useApp();
  return (
    <section id="marketing" data-chapter="marketing">
      <ChapterHero chapter={ch('marketing')} tornTop mobilePos="70% center" />
      <SceneBlock image="/img/marketing.jpg" height="185vh" position="center 35%" mobilePos="70% center">
        <div className="absolute left-[6%] top-[10%] max-w-[600px] pr-6 lg:left-[24%]">
          <FeatureCopy f={feature('marketing', 'product-network')} dark big />
          <PlayButton className="mt-6" onClick={() => openDemo('network')} />
        </div>
        <div className="absolute inset-x-[6%] top-[52%] lg:left-[18%] lg:right-[8%]">
          <BrowserMockup />
        </div>
      </SceneBlock>
      <Cream>
        <CardGrid>
          <Card visual={<ShopChannelCard />} f={feature('marketing', 'shop-campaigns-online')} />
          <Card visual={<MessagingPhoneCard />} f={feature('marketing', 'sms-marketing')} />
        </CardGrid>
        <CardGrid className="mt-16">
          <Card visual={<FormsVisual />} f={feature('marketing', 'forms-translation')} />
          <Card visual={<SegmentTemplatesVisual />} f={feature('marketing', 'segmentation-templates')} />
        </CardGrid>
        <Improvements chapter="marketing" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* VI — CHECKOUT */
export function CheckoutChapter() {
  return (
    <section id="checkout" data-chapter="checkout">
      <ChapterHero chapter={ch('checkout')} tornTop mobilePos="70% center" />
      <Cream>
        <FeatureBlock f={feature('checkout', 'personalized-shop-button')} big split visual={<ShopButtonVisual />} />
        <FeatureBlock f={feature('checkout', 'checkout-customization-market')} big visual={<CheckoutEditorVisual />} className="mt-24" />
        <Improvements chapter="checkout" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* VII — OPERATIONS */
export function OperationsChapter() {
  const heatmap = IMPROVEMENTS.operations.find((i) => i.label === 'Heatmaps in analytics')!;
  return (
    <section id="operations" data-chapter="operations">
      <ChapterHero chapter={ch('operations')} tornTop mobilePos="60% center" />
      <Cream>
        <CardGrid cols={3}>
          <Card visual={<TransfersVisual />} f={feature('operations', 'flexible-transfers')} />
          <Card visual={<QuickSaleVisual />} f={feature('operations', 'quick-sale')} />
          <Card visual={<WatchVisual />} f={feature('operations', 'apple-watch')} />
        </CardGrid>
        <FeatureBlock
          f={{ id: 'heatmaps', label: heatmap.label, desc: heatmap.desc }}
          big
          visual={<HeatmapVisual />}
          className="mt-24"
        />
        <Improvements chapter="operations" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* VIII — SHOP APP */
export function ShopAppChapter() {
  return (
    <section id="shop-app" data-chapter="shop-app">
      <ChapterHero chapter={ch('shop-app')} tornTop mobilePos="62% center" />
      <Cream>
        <div className="grid gap-6 md:grid-cols-3">
          <Card visual={<DynamicStorefrontCard />} f={feature('shop-app', 'dynamic-storefronts')} ratio="aspect-[3/5]" />
          <Card visual={<DealsFeedCard />} f={feature('shop-app', 'deals-feed')} ratio="aspect-[3/5]" />
          <Card visual={<ShoppableVideoCard />} f={feature('shop-app', 'shoppable-videos')} ratio="aspect-[3/5]" />
        </div>
        <FeatureBlock f={feature('shop-app', 'customizable-product-pages')} big split visual={<CustomPagesVisual />} className="mt-24" />
        <Improvements chapter="shop-app" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* IX — B2B */
export function B2BChapter() {
  return (
    <section id="b2b" data-chapter="b2b">
      <ChapterHero chapter={ch('b2b')} tornTop mobilePos="50% center" />
      <Cream>
        <FeatureBlock f={feature('b2b', 'collective-global')} big visual={<CollectiveVisual />} />
        <CardGrid className="mt-20">
          <Card visual={<ACHVisual />} f={feature('b2b', 'ach-payments')} />
          <div id={`f-${feature('b2b', 'suppliers-discover-retailers').id}`} className="scroll-mt-24">
            <div className="rounded-[4px] bg-cream-deep/60 p-4"><CollectiveVisual directory /></div>
            <h4 className="mt-3 text-[13px] font-bold leading-snug">{feature('b2b', 'suppliers-discover-retailers').label}</h4>
            <p className="mt-1 text-[12px] leading-[1.55] text-ink-soft">{feature('b2b', 'suppliers-discover-retailers').desc}</p>
            <a href="https://help.shopify.com" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 rounded-[4px] bg-white px-2 py-[3px] text-[10px] font-bold shadow-sm ring-1 ring-black/10 hover:bg-ink hover:text-white">Read help doc ↗</a>
          </div>
        </CardGrid>
        <FeatureBlock f={feature('b2b', 'payment-requests-fulfillment')} big visual={<PaymentRequestsVisual />} className="mt-20" />
        <Improvements chapter="b2b" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* X — FINANCE */
export function FinanceChapter() {
  return (
    <section id="finance" data-chapter="finance">
      <ChapterHero chapter={ch('finance')} tornTop mobilePos="60% center" />
      <Cream>
        <FeatureBlock f={feature('finance', 'capital-flex')} big split visual={<CapitalVisual />} />
        <FeatureBlock f={feature('finance', 'balance-transfers')} big visual={<BalanceVisual />} className="mt-24" />
        <FeatureBlock f={feature('finance', 'staff-cards')} big split visual={<StaffCardsVisual />} className="mt-24" />
        <Improvements chapter="finance" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* XI — SHIPPING */
export function ShippingChapter() {
  return (
    <section id="shipping" data-chapter="shipping">
      <ChapterHero chapter={ch('shipping')} tornTop mobilePos="58% center" />
      <Cream>
        <FeatureBlock f={feature('shipping', 'fedex-returns')} big split visual={<LabelVisual />} />
        <CardGrid className="mt-20">
          <Card visual={<PackageVisual />} f={feature('shipping', 'default-package')} />
          <Card visual={<SenderVisual />} f={feature('shipping', 'custom-sender')} />
        </CardGrid>
        <Improvements chapter="shipping" className="mt-20" />
        <BackToNav />
      </Cream>
    </section>
  );
}

/* XII — DEVELOPER */
export function DeveloperChapter() {
  return (
    <section id="developer" data-chapter="developer">
      <ChapterHero chapter={ch('developer')} demo="mcp" tornTop mobilePos="50% center" />
      <div data-surface="dark" className="relative z-[2] text-white">
        <TornEdge fill="#0b0b0d" className="relative z-10 -mt-[59px] md:-mt-[85px]" />
        <div className="relative bg-[#0b0b0d] px-5 pb-24 pt-8 md:px-10 lg:pl-[23%] lg:pr-[7%]">
          {DEV_GROUPS.map((g) => (
            <div key={g.title} className="mt-20 first:mt-4">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/45">{g.title}</h3>
              <div className="mt-8 grid gap-x-14 gap-y-12 md:grid-cols-2">
                {g.ids.map((id) => (
                  <FeatureCopy key={id} f={feature('developer', id)} dark />
                ))}
              </div>
              {g.title === 'Platform + Tools' && (
                <div className="mt-12 space-y-8">
                  <CodeVisual />
                  <TangleVisual />
                </div>
              )}
            </div>
          ))}
          <Improvements chapter="developer" dark className="mt-24" />
          <BackToNav dark />
        </div>
      </div>
    </section>
  );
}

/* OUTRO */
export function Outro() {
  const { scrollTo, openSearch } = useApp();
  return (
    <div data-surface="light" className="relative z-[2]">
      <TornEdge className="relative z-10 -mt-[59px] md:-mt-[85px]" />
      <div className="relative bg-cream px-6 pb-24 pt-16 text-center text-ink">
        <div className="font-serif text-[clamp(38px,6.5vw,80px)] leading-[1.02] tracking-tight">
          <Ornate text="The" /> Ren<span className="italic">//</span>ssance Edition
        </div>
        <p className="mt-4 font-serif italic text-[clamp(16px,2vw,22px)] opacity-65">
          A new world of commerce. 150+ product updates.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="https://www.shopify.com/free-trial" target="_blank" rel="noreferrer" className="rounded-full bg-ink px-7 py-3 text-[13px] font-bold text-white transition-transform hover:scale-105">
            Start for free
          </a>
          <button onClick={openSearch} className="rounded-full border border-ink/25 px-7 py-3 text-[13px] font-bold transition-colors hover:bg-ink hover:text-white">
            Search the updates
          </button>
        </div>
        <div className="mx-auto mt-14 flex max-w-[760px] flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-semibold opacity-60">
          {CHAPTERS.map((c) => (
            <button key={c.id} onClick={() => scrollTo(c.id)} className="hover:opacity-100 hover:underline">
              <span className="mr-1 font-serif text-[9px] opacity-60">{c.numeral}</span>{c.title}
            </button>
          ))}
        </div>
        <ContributionStrip />
      </div>
    </div>
  );
}
