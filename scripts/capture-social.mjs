// Retakes the link-preview screenshots in public/social from the running site.
//
//   npm run dev            (in another terminal)
//   npm run social         (or: npm run social -- http://localhost:5174 /work /about)
//
// Each page that shares a /social image gets a 1200x630 shot of its own first
// screen, taken with the Chrome already on this Mac and saved as a JPEG.
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { pageMetadata, unlistedPages, getPageMetadata } from '../src/data/pageMetadata.js';

const run = promisify(execFile);
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const args = process.argv.slice(2);
const base = (args.find(arg => arg.startsWith('http')) || 'http://localhost:5173').replace(/\/+$/, '');
const only = args.filter(arg => arg.startsWith('/'));
const routes = [...Object.keys(pageMetadata), ...Object.keys(unlistedPages)]
  .filter(route => getPageMetadata(route).image.startsWith('/social/'))
  .filter(route => !only.length || only.includes(route));

const scratch = await mkdtemp(join(tmpdir(), 'social-'));
try {
  for (const route of routes) {
    const shot = join(scratch, 'shot.png');
    await run(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--disable-features=LazyImageLoading', '--force-prefers-reduced-motion',
      `--user-data-dir=${join(scratch, 'profile')}`, '--window-size=1200,630', '--force-device-scale-factor=1',
      '--run-all-compositor-stages-before-draw', '--virtual-time-budget=20000', `--screenshot=${shot}`, `${base}${route}`,
    ]);
    const file = `public${getPageMetadata(route).image}`;
    await mkdir('public/social', { recursive: true });
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', shot, '--out', file]);
    console.log(`${route} -> ${file}`);
  }
} finally {
  await rm(scratch, { recursive: true, force: true });
}
