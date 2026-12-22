// Writes each brand's downloads next to its page in dist, from the same data
// the page is drawn from.
import { mkdir, writeFile } from 'node:fs/promises';
import stardust from '../src/data/brands/stardust.js';
import { brandCss, brandMarkdown } from '../src/lib/brandNotes.js';

for (const brand of [stardust]) {
  const directory = `dist/brand/${brand.slug}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/${brand.slug}-colors.css`, brandCss(brand));
  await writeFile(`${directory}/${brand.slug}-brand.md`, brandMarkdown(brand));
  console.log(`Wrote brand files for ${brand.name}.`);
}
