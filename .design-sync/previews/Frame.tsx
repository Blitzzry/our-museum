import { Frame, imageRatioCalculator } from 'our-museum';

// Neutral stand-in photos (the app's own photos are personal).
const photo = (w: number, h: number, a: string, b: string) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="url(#g)"/>` +
      `<circle cx="${w * 0.7}" cy="${h * 0.3}" r="${Math.min(w, h) * 0.12}" fill="#F5EFE4" opacity="0.8"/>` +
      `<path d="M0 ${h * 0.75} L${w * 0.35} ${h * 0.5} L${w * 0.6} ${h * 0.68} L${w} ${h * 0.45} L${w} ${h} L0 ${h}Z" fill="#542B2B" opacity="0.55"/>` +
    `</svg>`,
  );

// Frame sizes itself from two CSS variables the host layout sets.
const wall = {
  '--portrait-height': '200px',
  '--other-height': 'calc(var(--portrait-height) * 0.78)',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: 32,
  padding: 24,
  background: '#16140F',
} as React.CSSProperties;

export const AllPresets = () => (
  <div style={wall}>
    <Frame src={photo(600, 900, '#B08A4A', '#785A36')} title="Jardín" preset="portrait" />
    <Frame src={photo(800, 800, '#D9CBB5', '#96713B')} title="Café de la tarde" preset="square" />
    <Frame src={photo(1200, 900, '#817362', '#E9DDC8')} title="Noche de cine" preset="landscape" />
    <Frame src={photo(1600, 800, '#96713B', '#542B2B')} title="Atardecer" preset="panoramic" />
  </div>
);

export const FromImageSize = () => {
  const moments = [
    { title: 'Reconciliación', date: '4 de abril de 2026', width: 1524, height: 2032 },
    { title: 'Viaje', date: '19 de septiembre de 2026', width: 2032, height: 1524 },
  ];
  return (
    <div style={wall}>
      {moments.map((m) => (
        <figure key={m.title} style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div className="spotlight">
            <Frame
              src={photo(m.width, m.height, '#B08A4A', '#542B2B')}
              title={m.title}
              preset={imageRatioCalculator(m.width, m.height)}
            />
          </div>
          <figcaption className="caption">
            <span className="caption-title">{m.title}</span>
            <span className="caption-meta">{m.date}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
};

// Gallery mode: no height variables. Each Frame fills its grid column's
// width and takes its height from the preset's aspect ratio (as on /gallery).
export const GalleryGrid = () => (
  <section
    className="grid grid-cols-3 gap-6 items-start"
    style={{ padding: 24, background: '#16140F', width: 640 }}
  >
    <Frame src={photo(600, 900, '#B08A4A', '#785A36')} title="La primera de muchas" preset="portrait" />
    <Frame src={photo(800, 800, '#D9CBB5', '#96713B')} title="Ojitos" preset="square" />
    <Frame src={photo(1200, 900, '#817362', '#E9DDC8')} title="Una propuesta" preset="landscape" />
  </section>
);
