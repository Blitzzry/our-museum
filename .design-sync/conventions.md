# Our Museum: conventions for building with this system

Our Museum is a personal site presented as a museum at night, the **"Sala de noche"** look: dark, warm gallery walls, gold picture frames each lit by a soft warm spotlight, cream text and serif display type. The photos are the light in the room. Its UI copy is in **Spanish**. Write any new copy in Spanish too, in the same calm, intimate tone, for example "Nuestra historia" or "Desliza para comenzar".

## Setup

- No provider or wrapper is needed. Load `components/bundle.css`, then React, then `components/bundle.js`, and use `window.OurMuseum.Navbar`, `window.OurMuseum.Frame` and `window.OurMuseum.imageRatioCalculator`.
- **Frame has two sizing modes. Pick the one that matches the layout:**
  - **In a grid or block (gallery):** set nothing. The Frame stretches to its column's width and takes its height from the preset's ratio. Example: `<section className="grid grid-cols-3 gap-6 items-start">`.
  - **In a flex row or timeline (history):** give the container `--portrait-height: 200px; --other-height: calc(var(--portrait-height) * 0.78);`. Portrait frames are 2:3 at `--portrait-height`; square (1:1), landscape (4:3) and panoramic (2:1) frames sit at `--other-height`.
- Choose `preset` from the photo's pixel size with `imageRatioCalculator(width, height)`. It returns `"portrait" | "square" | "landscape" | "panoramic"`.
- The gold frame art ships inside the bundle. `src` is any image URL or `data:` URI. Images are served as-is, not through Next's optimizer.
- Navbar takes no props. It renders "Nuestro museo" and the four site links (Inicio, Galería, Nuestra historia, Pequeñas cosas). It marks the current page from the Next router; outside Next (as in these previews) no link is marked.
- Put a Frame inside an element with the `.spotlight` class to light the wall behind it, and add a `.caption` under it (see below).

## Styling idiom

The app combines **Tailwind 4 utilities**, a few **global classes** and **CSS variables** for the palette. Compiled Tailwind is in `components/bundle.css`: layout utilities such as `flex`, `flex-col`, `items-center`, `justify-between`, `grid`, `gap-*`, `px-*` resolve there, and so do the palette utilities `bg-wall`, `bg-wall-raised`, `border-wall-line`, `text-ink`, `text-ink-soft`, `text-ink-muted`, `text-gold`, `bg-gold` and the font utilities `font-display`, `font-serif`, `font-sans`.

Global classes:

| Class | Use |
|---|---|
| `.eyebrow` | Kicker above a title: Inter 11px/500, uppercase, letter-spacing .22em, gold |
| `.title` | Display heading: Playfair Display, `clamp(44px, 6vw, 76px)`, weight 400, line-height .95, cream |
| `.secondaryText` | Body copy: Lora 16px, line-height 1.7, `--color-ink-soft` |
| `.signature` | Lora italic 15px, gold. For closing lines such as "Tú y yo, siempre." |
| `.caption` | Museum label under a frame: a centered column holding `.caption-title` (Lora 15px, cream) and `.caption-meta` (Inter 11px, uppercase, muted; dates, places) |
| `.spotlight` | Wrapper that paints a soft warm radial light behind its content; brighter on hover/focus |
| `.btn-primary` | Gold pill button, min height 44px: `--color-gold` with dark `#16140F` text, Inter 14px/500, lifts on hover |
| `.btn-secondary` | Outline pill: transparent, gold text, `#B08A4A` border |
| `.reveal` | Starts faded and 12px low; add `.is-visible` to bring it in (the app uses an IntersectionObserver) |
| `.main-content` | Flex column that fills the remaining height |

**Motion.** Use the tokens `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`), `--ease-in-out`, `--duration-press` (160ms) and `--duration-ui` (200ms). Name the transitioned properties (never `transition: all`) and animate only `transform`/`opacity`. Pressables shrink to `scale(0.97)` on `:active`; hover effects sit inside `@media (hover: hover) and (pointer: fine)`. Use transitions, not keyframes, for anything a user can retrigger. Under `prefers-reduced-motion` movement (lifts, scales, slides) is removed but fades stay. In the app, pages slide in the direction of travel through React `<ViewTransition>` (`src/components/PageTransition.tsx`, classes `nav-forward`/`nav-back`/`swap` in `globals.css`).

**Palette.** Use the variables (they are always defined, on `:root`):

| Variable | Hex | Role | Contrast on wall |
|---|---|---|---|
| `--color-wall` | `#16140F` | Page background (the wall) | n/a |
| `--color-wall-raised` | `#1F1C17` | Raised surface, hover, active filter | n/a |
| `--color-wall-line` | `#3A342C` | Borders, dividers | decorative |
| `--color-ink` | `#F5EFE4` | Titles, main text | 16:1 |
| `--color-ink-soft` | `#D9CBB5` | Body copy, inactive links | ~12:1 |
| `--color-ink-muted` | `#A89A84` | Dates, counts, hints | 6.7:1 |
| `--color-gold` | `#C9A465` | Accents, active page, eyebrows, primary button | 7.9:1 |
| `--color-gold-bright` | `#D4B47A` | Hover on gold | 9.3:1 |
| `--color-gold-deep` | `#B08A4A` | Lines: the timeline rail, outlines | 5.8:1 |
| `--color-wine` | `#542B2B` | Reserved accent (unused today) | low: never for text |

Keep text at 4.5:1 or more: never put `--color-gold-deep` or `--color-wall-line` text on the wall for small copy, and on a gold button use the dark wall color for the label.

**Fonts** are loaded from Google Fonts. Use them through these variables: `var(--font-playfair-display)` for display, `var(--font-lora)` for body serif, `var(--font-inter)` for UI, labels and buttons (also the `body` font), and `var(--font-geist-sans)` and `var(--font-geist-mono)`. Always add a generic fallback: `font-family: var(--font-lora), Georgia, serif`.

## Where the truth lives

- `guidelines/docs/project-structure.md`: the site's routes, page layouts, the `Moment` data model, the copy file and which file to change for each request. Read it before designing a screen.
- `components/bundle.css`: every class and utility above, plus the Frame styles.
- `tokens.css` and `tokens.json`.
- `components/index.d.ts` (`FrameProps`) and `components/Frame/README.md` and `components/Navbar/README.md`.

## Example

```jsx
const { Navbar, Frame, imageRatioCalculator } = window.OurMuseum;

<div className="flex flex-col h-full bg-wall text-ink">
  <Navbar />
  <section className="flex items-center" style={{ '--portrait-height': '220px', '--other-height': 'calc(var(--portrait-height) * 0.78)', gap: 56, padding: 48 }}>
    <header className="flex flex-col" style={{ gap: 12 }}>
      <span className="eyebrow">El recorrido de nuestra historia</span>
      <h1 className="title" style={{ margin: 0 }}>Nuestra historia</h1>
      <button className="btn-primary">Entrar a nuestra historia</button>
    </header>
    <figure className="flex flex-col items-center" style={{ margin: 0, gap: 14 }}>
      <div className="spotlight">
        <Frame src={photoUrl} title="Jardín" preset={imageRatioCalculator(1524, 2032)} />
      </div>
      <figcaption className="caption">
        <span className="caption-title">Jardín</span>
        <span className="caption-meta">19 de septiembre de 2026</span>
      </figcaption>
    </figure>
  </section>
</div>
```
