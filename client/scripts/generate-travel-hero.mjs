// Travel hero backdrop (plane, coast, suitcase), decoded into dist/ at
// build time from the base64 asset beside this script — the push route
// used for this repo carries text files only, same as the favicons and
// book assets. To change the hero image, replace hero-fly.jpg.b64.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', 'dist');
if (!existsSync(dist)) {
  throw new Error('generate-travel-hero: dist missing — run vite build first');
}
const b64 = readFileSync(join(here, 'travel-assets', 'hero-fly.jpg.b64'), 'utf8');
const outDir = join(dist, 'assets', 'travel');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'hero-fly.jpg'), Buffer.from(b64.replace(/\s/g, ''), 'base64'));
console.log('travel hero: /assets/travel/hero-fly.jpg');

// Destination ad posters, same base64 route.
for (const name of readdirSync(join(here, 'travel-assets'))) {
  if (!name.startsWith('ad-') || !name.endsWith('.jpg.b64')) continue;
  const out = name.slice(0, -4);
  writeFileSync(join(outDir, out), Buffer.from(readFileSync(join(here, 'travel-assets', name), 'utf8').replace(/\s/g, ''), 'base64'));
  console.log('travel ad: /assets/travel/' + out);
}
