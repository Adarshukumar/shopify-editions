# The Ren//ssance Edition

An independent, fan-made **scrollytelling design study** recreating the Shopify Editions
Winter '26 "Renaissance" experience: a continuous fixed-camera background that crossfades
through painterly scenes, torn-paper cream panels, an organic iris opening, and a full
12-chapter / 150+ update catalogue with search, demos and notifications.

> **Owner / Author:** Adarsh Kumar — Full-Stack Developer
> **Portfolio:** https://adarshu.vercel.app/
> **GitHub:** https://github.com/adarshukumar
> **© 2026 Adarsh Kumar. All rights reserved.**

---

## How the app works

| Layer | File | Role |
| --- | --- | --- |
| Continuous camera | `src/components/BackgroundStage.tsx` | One fixed layer; crossfades + Ken-Burns drifts between every scene painting registered via `data-bg`. No hard cuts. |
| Narrative foreground | `src/components/Scene.tsx` | Transparent pinned text layers (`MainHero`, `ChapterHero`, `SceneBlock`) + torn-paper edges. |
| Ambient life | `src/components/AmbientParticles.tsx` | Sprite-glow dust/stars, IntersectionObserver-gated, reduced-motion aware. |
| Opening | `src/components/Intro.tsx` | Schematic lines → organic iris reveal → centered index that eases out and settles into the fixed chrome slots. |
| Chrome | `src/components/Chrome.tsx` | Adaptive header, Editions menu, search trigger, chapter nav, creator footer, scroll progress, mobile contents sheet. |
| Smooth scroll | `src/lib/lenis.ts` | Lenis inertial scroll + distance-aware eased programmatic glides with arrival pulse. |
| Motion language | `src/lib/motion.ts` | Shared easing presets for open/close of every overlay. |
| Content | `src/data/editions.ts` | All 12 chapters, features, improvements, skills, search index. |
| Cream content | `src/components/Cream.tsx` | Reveal-animated headings, feature copy, cards, improvements grids. |
| Mockups | `src/components/mockups/*` | Hand-built HTML/CSS product mockups (admin, POS, phones, finance, dev). |
| Overlays | `src/components/Modals.tsx`, `SearchOverlay.tsx` | Animated demo players, get-notified form, full-text search. |

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # production build -> dist/
```

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
it installs dependencies, builds the site and publishes `dist/` to **GitHub Pages**
at <https://adarshukumar.github.io/shopify-editions/>. You can also start it by hand
from the **Actions** tab (*Run workflow*).

The workflow passes the path the site is served from in `VITE_BASE_PATH` (`base` in
`vite.config.ts`), so the same build works at `/` and under a sub-path such as
`/shopify-editions/`. To preview that locally: `VITE_BASE_PATH=/shopify-editions/ npm run build && npm run preview`.

## Credits & attribution

- **Design & implementation:** Adarsh Kumar (https://github.com/adarshukumar)
- **Brand:** pixel-"A" monogram, primary `#4A6BFF`, secondary `#F1F0EC`.
- This is an **independent design study** of the Shopify Editions experience.
  It is **not affiliated with or endorsed by Shopify**. Shopify and Shopify Editions
  are trademarks of Shopify Inc.; referenced product names/descriptions are factual
  product information used for study purposes.

## No-copying notice

**This project is the intellectual property of Adarsh Kumar. Copying, redistributing,
or recreating it without permission is not allowed.**

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). All contribution credit goes to
**github.com/adarshukumar**.

## License

All Rights Reserved — see [LICENSE](./LICENSE).