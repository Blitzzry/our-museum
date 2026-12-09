# design-sync notes: our-museum

This is a Next.js 16 app, not a component library. There is no `dist/` and no Storybook (shape `package`). The converter bundles `.design-sync/entry.ts`, a barrel that re-exports `Navbar`, `Frame` and `imageRatioCalculator` from `src/components/`.

## Build

- **Before the converter, run `cfg.buildCmd` (`node .design-sync/build-css.mjs`).** It compiles `src/app/globals.css` (Tailwind 4) with `@tailwindcss/postcss` into `.design-sync/.cache/app.css`, which is `cfg.cssEntry`. Without that step, Navbar's utilities (`py-4 flex justify-around`) and the global classes (`.title`, `.btn-primary`, …) don't ship.
- **Tailwind scans the whole repo** (respecting `.gitignore`), including `.design-sync/previews/`. A utility used only in a preview or in the header still gets generated.
- **`next/*` needs two shims, imported first in `entry.ts`:**
  - `next-env-shim.ts` defines `globalThis.process.env`. Without it, the bundle dies on load with `ReferenceError: process is not defined`, and `[BUNDLE_EXPORT]` says nothing is on `window.OurMuseum`.
  - `next-image-config.ts` sets `__NEXT_IMAGE_OPTS = {...imageConfigDefault, unoptimized: true}`. Without it, string `src` values get rewritten to `/_next/image?...`, which doesn't exist outside a Next server.
- **Fonts:** the app loads them with `next/font/google`, which exists only inside Next. `.design-sync/fonts.css` (imported by `entry.ts`) adds a Google Fonts `@import` and defines the same `--font-*` variables. Validate prints `[FONT_REMOTE]` for them, which is expected.
- **Props:** `FrameProps` isn't exported, so `.d.ts` extraction gives an empty interface. The props are hand-written in `cfg.dtsPropsFor`. If Frame's props change, update that entry.
- **Frame art:** on 2026-12-07, `Frame.tsx` was changed (with the user's OK) to import the three frame PNGs instead of using `/images/frames/...` string paths, so the art bundles in as data URLs. That's why `_ds_bundle.js` is about 3 MB.

## Guidelines

- The project guide (`docs/project-structure.md`: routes, layouts, `Moment` model, copy, which file to edit) gets in through the default `docs/*.md` glob, and is published as `guidelines/docs/project-structure.md`. Don't move it under `.design-sync/`: guidelines inside a dot folder never reach the published layout.
- Re-check this guide when routes, `moments.ts` or `es.json` change (`/letters` is empty today).

## Previews

- Both are authored in `.design-sync/previews/`. They use generated SVG placeholder photos, never the photos in `public/images/`, which are personal.
- Frame has two sizing modes. In a grid (`/gallery`) it takes its column's width and gets its height from the ratio, with no variables (`GalleryGrid` story). In a flex row or timeline (`/history`) it uses `--portrait-height` and `--other-height` (`AllPresets` and `FromImageSize` stories).

## App design

- On 2026-12-07 the app moved to the **"Sala de noche"** look (dark wall, spotlit frames, gold accents), chosen by the user. The palette is now on `:root` in `globals.css`, so `[THEME_SKIPPED]` should no longer appear; and `layout.tsx` applies every font variable. `conventions.md` documents both; re-check its palette table and class list if `globals.css` changes.
- `Navbar` is now a client component that uses `usePathname()`. Outside a Next router it returns null and nothing is marked active. Watch the Navbar preview after a Next upgrade.
- The new `Lightbox` (`src/components/lightbox/`) is not in the bundle: it is a page-level piece, described in `docs/project-structure.md`.

## Known render warns

- None.

## Re-sync risks

- The palette table and the class list in `conventions.md` are copied from `globals.css`. Re-check them if it changes.
- `cfg.dtsPropsFor.Frame` duplicates `FrameProps`. It goes stale if the props change.
- A Next upgrade can rename `next/dist/shared/lib/image-config` or add new `process.env.__NEXT_*` reads. Watch for render errors after a bump.
- The Google Fonts URL in `fonts.css` must keep matching the families `layout.tsx` loads.
