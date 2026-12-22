import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pageMetadata, unlistedPages } from '../../src/data/pageMetadata.js';
import { portfolioStudies } from '../../src/data/caseStudies.js';
import { staticContent } from '../static-content.mjs';

const file = route => readFile(`dist${route === '/' ? '' : route}/index.html`, 'utf8');
const body = html => html.split('<div data-prerendered>')[1]?.split('<script')[0] ?? '';
const text = html => body(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('every public page carries its own text before JavaScript runs', async () => {
  for (const route of Object.keys(pageMetadata)) {
    const html = await file(route);
    assert.equal([...body(html).matchAll(/<h1[\s>]/g)].length, 1, `${route} needs one h1`);
    assert.ok(text(html).split(' ').length > 60, `${route} has too little text`);
    assert.ok(!body(html).includes('route-loading'), `${route} rendered the loading state`);
  }
});

test('the UI kit and case study pages say what they are about', async () => {
  const kit = text(await file('/uikit'));
  for (const phrase of ['LaunchKit Free', '101 variants', '$0', '$49', 'Where do I start?']) assert.ok(kit.includes(phrase), phrase);
  for (const study of portfolioStudies) assert.ok(text(await file(`/${study.slug}`)).length > 1200, study.slug);
});

test('the static copy never loads media ahead of the app', async () => {
  for (const route of Object.keys(pageMetadata)) {
    const content = body(await file(route));
    assert.doesNotMatch(content, /<(video|audio|iframe|link|style)\b/, route);
    for (const [tag] of content.matchAll(/<img\b[^>]*>/g)) assert.match(tag, /loading="lazy"/, route);
  }
  assert.equal(staticContent('<p>Hi</p><img src="/a.webp" loading="eager"/><video><source/></video>'), '<p>Hi</p><img loading="lazy" decoding="async" src="/a.webp"/>');
});

test('unlisted pages stay empty and wrong links get the not-found page', async () => {
  for (const route of Object.keys(unlistedPages)) assert.ok((await file(route)).includes('<div id="root"></div>'), route);
  const missing = await readFile('dist/404.html', 'utf8');
  assert.ok(text(missing).includes('both lost'));
  assert.ok(missing.includes('content="noindex"'));
  assert.match(await readFile('dist/_redirects', 'utf8'), /\/\*\s+\/404\.html\s+404/);
});
