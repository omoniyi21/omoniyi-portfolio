import { portfolioStudies } from './caseStudies.js';
import { getPublishedObservations } from './observations.js';

export const siteOrigin = 'https://omoniyialimi.com';
// Every page shares a screenshot of itself. scripts/capture-social.mjs takes
// them from the running site; run `npm run social` after a page changes.
export const socialImage = route => `/social/${route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')}.jpg`;
const page = (title, description, imageAlt = 'Omoniyi Alimi portfolio homepage') => ({ title, description, imageAlt });
export const pageMetadata = {
  '/': page('Omoniyi Alimi — Senior Product Designer', 'Explore Omoniyi Alimi’s product design portfolio: thoughtful digital experiences, enterprise systems, and human-centered work across government and healthcare.'),
  '/work': page('Selected Work | Omoniyi Alimi', 'Explore eight design case studies spanning legislative voting, copyright systems, financial workflows, agricultural applications, patient onboarding, a wedding identity, a nail-artist brand, and this portfolio’s own design.', 'Selected work by Omoniyi Alimi'),
  '/resume': page('Résumé | Omoniyi Alimi, Senior Product Designer', 'Résumé of Omoniyi Alimi, a senior product designer with nine years designing government, healthcare, and enterprise systems.', 'Résumé of Omoniyi Alimi, senior product designer'),
  '/resume/experience': page('Résumé | Omoniyi Alimi, Product & Experience Designer', 'Résumé of Omoniyi Alimi, a product and experience designer who designs and builds interactive, visual, and systems-driven work.', 'Résumé of Omoniyi Alimi, product and experience designer'),
  '/visual': page('Visual & Illustration | Omoniyi Alimi', 'Illustration, custom lettering, and brand identity from Omoniyi Alimi, rooted in the OMDesigns practice that grew into Omoniyi Studio.', 'Omoniyi Alimi visual and illustration archive'),
  '/brand/stardust': page('Stardust, the Brand Behind the Site | Omoniyi Alimi', 'Meet Stardust: how the character came to be, and the color, type, paper and controls behind Omoniyi Alimi’s portfolio.', 'The Stardust brand page, with a small skeptical asteroid'),
  '/about': page('About | Omoniyi Alimi', 'Meet Omoniyi Alimi, a senior product designer bringing curiosity, research, and systems thinking to complex digital products.', 'About Omoniyi Alimi'),
  '/observations': page('Observations | Omoniyi Alimi', 'Field notes by Omoniyi Alimi on design, work, remote life, and the everyday observations that shape a creative practice.', 'Observations — Things I’m noticing. Notes on systems, stories, design, and life.'),
  '/studio': page('Omoniyi Studio | Diagnose First, Then Design', 'Omoniyi Studio diagnoses what isn’t working on your website or product before designing anything. Every project starts with a $500 diagnosis, credited toward the work.', 'Omoniyi Studio homepage'),
  '/studio/admission': page('Admission: The $500 Diagnosis | Omoniyi Studio', 'Admission is a $500 diagnosis of your website. Nine things your customers feel, checked with free industry tools and by hand, with proof for every finding.', 'Admission, the $500 diagnosis from Omoniyi Studio'),
  '/studio/about': page('About | Omoniyi Studio', 'The Omoniyi Studio manifesto: good design should leave you clearer than it found you. Diagnose before prescribing, and leave clients more capable, not more dependent.', 'About Omoniyi Studio'),
  '/studio/inquire': page('Tell Me What Isn’t Working | Omoniyi Studio', 'Tell Omoniyi Studio what isn’t working. A few questions, then a free 20-minute fit call.', 'Omoniyi Studio inquiry form'),
  '/uikit': page('Omoniyi UI — Thoughtful Figma UI Kits', 'Reusable Figma UI kits for getting version one out the door. Explore the component playground and start with LaunchKit Free.', 'Omoniyi UI homepage featuring LaunchKit Figma UI kits'),
};
for (const study of portfolioStudies) {
  pageMetadata[`/${study.slug}`] = page(`${study.client}: ${study.title} | Omoniyi Alimi`, study.summary, `${study.client}: ${study.title} case study`);
}
for (const post of getPublishedObservations()) {
  // Sharing follows the article cover, including its reduced-motion still.
  const image = post.cardImageStill || post.cardImage;
  if (!image || !post.cardImageAlt || !post.cardImageWidth || !post.cardImageHeight) {
    throw new Error(`Published observation ${post.slug} needs a cover, alt text, and dimensions.`);
  }
  pageMetadata[`/observations/${post.slug}`] = {
    title: `${post.title} | Omoniyi Alimi`,
    description: post.seoDescription || post.excerpt,
    image,
    imageAlt: post.cardImageAlt,
    imageWidth: post.cardImageWidth,
    imageHeight: post.cardImageHeight,
    type: 'article',
  };
}
// Unlisted pages: prerendered with noindex, left out of the sitemap, and
// never linked from the site. Share the link directly.
export const unlistedPages = {
  '/skylight': { ...page('Skylight Interview Deck | Omoniyi Alimi', 'Case studies from Omoniyi Alimi for the Skylight Senior/Staff Product Designer role on the U.S. Air Force contract.', 'Skylight interview deck by Omoniyi Alimi'), noindex: true },
  '/ateam': { ...page('People and Agents in One Workspace | Omoniyi Alimi', 'A walkthrough from Omoniyi Alimi for the A.Team Product Designer mission: how clients, agents and I share one workspace, and who sees and approves what.', 'A.Team walkthrough by Omoniyi Alimi'), noindex: true },
};
for (const [route, metadata] of Object.entries({ ...pageMetadata, ...unlistedPages })) metadata.image ??= socialImage(route);
export function getPageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const canonicalPath = path === '/uikits' ? '/uikit' : path;
  return { ...(pageMetadata[canonicalPath] || unlistedPages[canonicalPath] || { ...page('Page Not Found | Omoniyi Alimi', 'This page could not be found. Explore Omoniyi Alimi’s selected work, studio, and observations.'), image: socialImage('/') }), canonical: `${siteOrigin}${canonicalPath}` };
}
const imageType = image => image.endsWith('.webp') ? 'image/webp' : image.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
export function metadataTags(metadata) {
  return [
    ['name', 'description', metadata.description],
    ['property', 'og:type', metadata.type || 'website'],
    ['property', 'og:site_name', 'Omoniyi Alimi'],
    ['property', 'og:title', metadata.title],
    ['property', 'og:description', metadata.description],
    ['property', 'og:url', metadata.canonical],
    ['property', 'og:image', `${siteOrigin}${metadata.image}`],
    ['property', 'og:image:type', imageType(metadata.image)],
    ['property', 'og:image:width', String(metadata.imageWidth || 1200)],
    ['property', 'og:image:height', String(metadata.imageHeight || 630)],
    ['property', 'og:image:alt', metadata.imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', metadata.title],
    ['name', 'twitter:description', metadata.description],
    ['name', 'twitter:image', `${siteOrigin}${metadata.image}`],
    ['name', 'twitter:image:alt', metadata.imageAlt],
    ...(metadata.noindex ? [['name', 'robots', 'noindex, nofollow']] : []),
  ];
}

// Each space gets its own favicon (public/favicons/*.svg), from the Stardust
// brand sheet: Studio and UI Kit pages use theirs, everything else Portfolio.
export function faviconFor(pathname = '/') {
  if (/^\/studio(\/|$)/.test(pathname)) return '/favicons/studio.svg';
  if (/^\/uikits?(\/|$)/.test(pathname)) return '/favicons/ui.svg';
  return '/favicons/portfolio.svg';
}
