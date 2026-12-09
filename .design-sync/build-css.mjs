// design-sync buildCmd: compiles the app's Tailwind 4 stylesheet
// (src/app/globals.css) to plain CSS, the way `next build` does via
// @tailwindcss/postcss, so the design-system bundle carries the app's
// utilities, tokens and global classes (.title, .btn-primary, ...).
// Output is gitignored; config.json's cssEntry points at it.
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const from = 'src/app/globals.css';
const out = '.design-sync/.cache/app.css';
const result = await postcss([tailwind({ base: process.cwd() })])
  .process(readFileSync(from, 'utf8'), { from });
mkdirSync('.design-sync/.cache', { recursive: true });
writeFileSync(out, result.css);
console.log(`wrote ${out} (${(result.css.length / 1024).toFixed(1)} KB)`);
