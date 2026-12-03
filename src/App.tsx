/**
 * The Ren//ssance Edition — app shell.
 * Author / Owner: Adarsh Kumar · https://github.com/adarshukumar
 * © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
 */
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppContext, scrollToAnchor, type DemoId } from './lib/app-context';
import { initLenis, destroyLenis, stopLenis, startLenis } from './lib/lenis';
import Intro from './components/Intro';
import Chrome from './components/Chrome';
import SearchOverlay from './components/SearchOverlay';
import { DemoModal, NotifyModal } from './components/Modals';
import { MainHero } from './components/Scene';
import BackgroundStage from './components/BackgroundStage';
import { DeveloperInfoPage } from './components/Developer';
import {
  AgenticChapter, B2BChapter, CheckoutChapter, DeveloperChapter, FinanceChapter, MarketingChapter,
  OnlineChapter, OperationsChapter, Outro, RetailChapter, ShippingChapter, ShopAppChapter, SidekickChapter,
} from './components/chapters';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [demo, setDemo] = useState<{ id: DemoId; prompt?: string } | null>(null);
  const [notify, setNotify] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [developerOpen, setDeveloperOpen] = useState(false);

  const modalOpen = !!demo || !!notify || searchOpen || developerOpen;

  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  useEffect(() => {
    const locked = !introDone || modalOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    if (locked) stopLenis(); else startLenis();
    return () => { document.body.style.overflow = ''; };
  }, [introDone, modalOpen]);

  const api = useMemo(
    () => ({
      openDemo: (id: DemoId, prompt?: string) => setDemo({ id, prompt }),
      openNotify: (feature: string) => setNotify(feature),
      openSearch: () => setSearchOpen(true),
      openDeveloper: () => setDeveloperOpen(true),
      scrollTo: scrollToAnchor,
    }),
    []
  );

  return (
    <AppContext.Provider value={api}>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <Chrome visible={introDone} />
      <BackgroundStage />
      <main>
        <MainHero />
        <SidekickChapter />
        <AgenticChapter />
        <OnlineChapter />
        <RetailChapter />
        <MarketingChapter />
        <CheckoutChapter />
        <OperationsChapter />
        <ShopAppChapter />
        <B2BChapter />
        <FinanceChapter />
        <ShippingChapter />
        <DeveloperChapter />
        <Outro />
      </main>
      <AnimatePresence>
        {demo && <DemoModal key="demo" id={demo.id} prompt={demo.prompt} onClose={() => setDemo(null)} />}
        {notify && <NotifyModal key="notify" feature={notify} onClose={() => setNotify(null)} />}
        {searchOpen && <SearchOverlay key="search" open onClose={() => setSearchOpen(false)} />}
        {developerOpen && <DeveloperInfoPage key="dev" onBack={() => setDeveloperOpen(false)} />}
      </AnimatePresence>
    </AppContext.Provider>
  );
}
