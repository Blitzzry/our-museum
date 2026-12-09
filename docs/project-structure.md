# Our Museum: how the site is built

Our Museum ("Nuestro museo") is a personal Next.js 16 site (App Router, React 19, Tailwind 4) that presents a couple's shared memories as a museum. Photos hang in gold frames, and the copy is warm, intimate Spanish. Use this page to map a request onto the real code. Every path below is in the repo.

## Site shell (`src/app/layout.tsx`)

- `<body>` is a full-height flex column (`flex flex-col h-screen`). `Navbar` sits on top, and below it `<main className="flex-1 min-h-0 flex flex-col">` holds the page.
- The look is **"Sala de noche"**: a dark, warm gallery wall (`--color-wall` `#16140F`) where the photos are the light. Every frame sits on a soft warm `.spotlight`. The palette lives as CSS variables in `src/app/globals.css` (see the conventions header).
- The fonts are loaded with `next/font/google` and all applied on `<html>`: Playfair Display (titles), Lora (body, captions), Inter (UI, labels; the `body` font), Geist and Geist Mono. `<html lang="es">`.
- `Navbar` is a client component: "Nuestro museo" on the left, uppercase links on the right, the current page in gold with a gold underline (`aria-current="page"`).

## Pages (routes)

| Route | File | What it is |
|---|---|---|
| `/` | `src/app/page.tsx` + `home.module.css` | Hero. On wide screens (`lg`) a 3-column grid: the left column holds `.eyebrow`, `.title` "Nuestra historia", `.secondaryText`, a `.btn-primary` link to `/history` and the `.signature` "Tú y yo, siempre.". The right 2 columns hold a full-height photo that dissolves into the wall (mask from the left, plus a dark vignette). On phones the photo is on top and fades downward, and the text sits below. |
| `/gallery` | `src/app/gallery/page.tsx` + `gallery.module.css` | Gallery. On `lg`, a 19rem sidebar (`.eyebrow`, `.title` "Galería", `.secondaryText`, filter buttons with lucide icon, label and count); on phones the same header stacks on top and the filters become a horizontal row of pill chips. The wall is an auto-fill grid (min 140px columns on phones, 200px on `lg`). Each piece is a button: a `Frame` in a `.spotlight` plus a `.caption` (title + Spanish date). Clicking opens `Lightbox` (`src/components/lightbox/`): a native `<dialog>` with the photo large, date · place, title, optional description, "n / total", close and ←/→ arrows (keyboard too). |
| `/history` | `src/app/history/page.tsx` + `history.module.css` | A horizontal "corridor". It opens with an intro (`.eyebrow`, `.title`, `.secondaryText` and the scroll hint with a nudging arrow), then a 1px gold rail that fades at both ends. Memories sorted by date (a sorted copy) alternate below and above the rail, each with a small gold dot on the rail, a `Frame` in a `.spotlight`, and a `.caption` (title, date in a `<time>`, italic place). Each memory fades in as it scrolls into view (`.reveal` + IntersectionObserver). The corridor ends with the `.signature`. Frame heights come from `--portrait-height: clamp(150px, min(34cqh, 330px), 340px)` and `--other-height: calc(var(--portrait-height) * 0.78)`. |
| `/little-things` | `src/app/little-things/page.tsx` + `littleThings.module.css` | "Pequeñas cosas": a header (`.eyebrow`, `.title`, `.secondaryText`, a live "n de 8 descubiertas" count) and a grid of museum placards (2 columns on phones, auto-fill 220px on `lg`). Each placard is a button: the front shows "N.º 01", a lucide icon in a gold ring, a Playfair title and "Toca para descubrir"; tapping turns it over (3D `rotateY`, 420ms `--ease-in-out`, a transition so a second tap reverses it) to a warmer back with the detail in Lora italic. Under reduced motion the faces crossfade instead. Content: `src/data/littleThings.ts`. |
| `/letters` | `src/app/letters/page.tsx` | **Empty file, not built yet.** Its copy already exists in `es.json` under `letters`. |

`Navbar` links, in order, to `/`, `/gallery`, `/history` and `/little-things`; on narrow screens the link row scrolls sideways and keeps the current page in view. The copy file also has entries for sections that don't exist yet, `letters` ("Cartas") and `future` ("El futuro"), plus a `footer` (also not built).

## Content model

**Memories** live in `src/data/moments.ts` as a static array of `Moment`:

```ts
type Moment = {
  id: string;
  title: string;           // e.g. "Jardin"
  date: string;            // ISO "2026-09-19"
  place?: string;          // e.g. "Medellin, Colombia"
  image: string;           // a path under public/images/
  width: number;           // the photo's pixel size; it picks the Frame preset
  height: number;
  category: "trips" | "special" | "everyday";
  description?: string;
};
```

The gallery filters are `all` (Todos, lucide `Images`), `trips` (Paseos, `Camera`), `special` (Días especiales, `Star`) and `everyday` (Cotidianos, `Users`). Icons come from `lucide-react` at `size={15} strokeWidth={1.8}`. They are not part of this design system's bundle.

## Copy

All UI text comes from `src/i18n/es.json`. No string is hard-coded in the components. Each section has the keys `eyebrow` (uppercase kicker), `title`, `description`, button labels, and empty-state titles and descriptions. `common` holds shared buttons (Guardar, Cancelar, Editar, Eliminar, …), states ("Preparando nuestros recuerdos...") and a delete confirmation. When you design a new screen, take its text from `es.json` if the key exists. Otherwise write new Spanish copy in the same voice.

## Asking for changes

- Restyle a component: `src/components/frame/frame.module.css` (Frame), the Tailwind classes in `src/components/Navbar.tsx`, or `src/components/lightbox/lightbox.module.css` (the photo viewer).
- Motion: easing tokens and press/hover rules in `globals.css`; page slides in `src/components/PageTransition.tsx` (each `page.tsx` wraps itself) with direction from `Navbar` (`transitionTypes`); the gallery filter crossfades through a keyed `<ViewTransition>`.
- Dates are shown with `formatDate` from `src/i18n/formatDate.ts` ("19 de septiembre de 2026").
- Global type, buttons or palette: `src/app/globals.css`.
- A page's layout: that route's `page.tsx` and its `*.module.css`.
- Text: `src/i18n/es.json`. Memories: `src/data/moments.ts`. Little things: `src/data/littleThings.ts`.
