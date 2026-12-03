// Author / Owner: Adarsh Kumar · https://adarshu.vercel.app/ · https://github.com/adarshukumar
// © 2026 Adarsh Kumar. All rights reserved. See LICENSE.
import { createContext, useContext } from 'react';
import { lenisScrollTo } from './lenis';

export type DemoId = 'sidekick' | 'agentic' | 'tinker' | 'network' | 'mcp';

export interface AppAPI {
  openDemo: (id: DemoId, prompt?: string) => void;
  openNotify: (feature: string) => void;
  openSearch: () => void;
  openDeveloper: () => void;
  scrollTo: (anchor: string, flash?: boolean) => void;
}

export const AppContext = createContext<AppAPI>({
  openDemo: () => {},
  openNotify: () => {},
  openSearch: () => {},
  openDeveloper: () => {},
  scrollTo: () => {},
});

export const useApp = () => useContext(AppContext);

export function scrollToAnchor(anchor: string, flash = false) {
  const el = document.getElementById(anchor);
  if (!el) {
    lenisScrollTo(0);
    return;
  }
  const isFeature = anchor.startsWith('f-') || anchor.startsWith('imp-');
  lenisScrollTo(el, -72, () => {
    if (isFeature || flash) {
      el.classList.remove('flash-target');
      void (el as HTMLElement).offsetWidth;
      el.classList.add('flash-target');
      window.setTimeout(() => el.classList.remove('flash-target'), 4000);
    }
  });
}
