import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const labelFiles = [
  'src/pages/Work.jsx',
  'src/pages/Visual.jsx',
  'src/pages/About.jsx',
  'src/pages/Observations.jsx',
  'src/pages/ProjectCaseStudy.jsx',
  'src/pages/NotFound.jsx',
  'src/components/shared/section-header/SectionHeader.jsx',
  'src/components/personal-effects/PersonalEffects.jsx',
  'src/components/personal-effects/CurrentFavoritesSlider.jsx',
  'src/components/observations/ObservationsNotebook.jsx',
  'src/components/process/ProcessSection.jsx',
  'src/components/contact/RecommendationForm.jsx',
  'src/components/contact/CurrentFavoritesForm.jsx',
];

test('AI star glyphs stay out of Portfolio eyebrow, kicker and metadata labels', () => {
  for (const file of labelFiles) {
    const source = readFileSync(file, 'utf8');
    assert.equal(source.includes('✦'), false, `${file} still contains an AI star glyph`);
  }

  const writeMe = readFileSync('src/components/contact/WriteMe.jsx', 'utf8');
  const metadata = writeMe.match(/<div className="write-me__meta">[\s\S]*?<\/div>/)?.[0];
  assert.ok(metadata, 'Write me metadata label is missing');
  assert.equal(metadata.includes('✦'), false, 'Write me metadata still contains an AI star glyph');
});

test('Observations uses two columns and collapses to one column on phones', () => {
  const css = readFileSync('src/styles/pages/observations.css', 'utf8');
  assert.match(
    css,
    /\.observation-index\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s,
  );
  assert.match(
    css,
    /@media \(max-width: 600px\) \{\s*\.observation-index \{ grid-template-columns: minmax\(0, 1fr\); \}/,
  );
});
