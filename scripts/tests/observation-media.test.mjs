import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// Guards against an image being renamed or converted while the article
// still points at the old file.
test('every Observations media file referenced in data exists in public/', () => {
  const source = readFileSync('src/data/observations.js', 'utf8');
  const files = [...source.matchAll(/file: "([^"]+)"/g)].map(m => m[1]);
  assert.ok(files.length > 0);
  for (const file of files) assert.ok(existsSync(`public/observations/padme/${file}`), `missing public/observations/padme/${file}`);
  // The 2026 top five names its loops without an extension; each needs its still.
  const topFive = readFileSync('src/data/topFiveMovies2026Observation.js', 'utf8');
  const loops = [...topFive.matchAll(/loop\("([^"]+)"/g)].map(m => m[1]);
  assert.equal(loops.length, 10);
  for (const name of loops) for (const file of [`${name}.webp`, `${name}-still.webp`]) assert.ok(existsSync(`public/observations/top-5-2026/${file}`), `missing public/observations/top-5-2026/${file}`);
  for (const [, path] of source.matchAll(/["'`](\/observations\/[^"'`$]+\.(?:png|webp|gif|jpe?g))["'`]/g)) {
    assert.ok(existsSync(`public${path}`), `missing public${path}`);
  }
});
