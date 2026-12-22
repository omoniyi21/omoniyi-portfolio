import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import stardust from '../../src/data/brands/stardust.js';
import { ratio, useFor } from '../../src/lib/contrast.js';
import { brandCss, brandMarkdown } from '../../src/lib/brandNotes.js';

const steps = Object.fromEntries(stardust.color.scales.flatMap(scale => scale.steps.map(step => [step.token, step.hex])));

test('the Stardust page shows the same colors the site uses', async () => {
  const css = await readFile('src/styles/tokens/scales.css', 'utf8');
  const tokens = [...css.matchAll(/--color-([a-z]+)-(\d+):\s*(#[0-9a-f]{6})/gi)];
  assert.ok(tokens.length > 50);
  for (const [, family, step, hex] of tokens) assert.equal(steps[`${family}/${step}`], hex.toUpperCase(), `${family}/${step}`);
});

test('main colors and roles point at real scale steps', () => {
  for (const { title, token, hex } of stardust.color.anchors) assert.equal(steps[token], hex, title);
  for (const [role, light, dark] of stardust.color.roles) assert.ok(steps[light] && steps[dark], role);
});

test('contrast never rounds up to a pass', () => {
  assert.equal(ratio('#000000', '#FFFFFF'), '21.0');
  assert.equal(ratio('#B4537B', '#FFFAD6'), '4.4');
  assert.equal(useFor('#B4537B', '#FFFAD6'), 'Large, UI');
  assert.equal(useFor('#5B4FC9', '#FFFAD6'), 'Text');
});

test('the built downloads match the brand data', async () => {
  const base = `dist/brand/${stardust.slug}/${stardust.slug}`;
  assert.equal(await readFile(`${base}-colors.css`, 'utf8'), brandCss(stardust));
  const notes = await readFile(`${base}-brand.md`, 'utf8');
  assert.equal(notes, brandMarkdown(stardust));
  assert.ok(!/undefined|NaN/.test(notes));
});
