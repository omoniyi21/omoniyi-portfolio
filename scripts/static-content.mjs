// Turns a rendered page into a light, text-first copy for readers that don't
// run JavaScript (search and AI crawlers, link readers, a failed script).
// Media is dropped or made lazy so the hidden copy never costs a visitor a
// download: the app loads its own.
export function staticContent(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|video|audio|iframe|canvas|noscript)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<link\b[^>]*>/g, '')
    .replace(/<img\b[^>]*>/g, tag => tag
      .replace(/\s(?:loading|fetchPriority|fetchpriority|decoding)="[^"]*"/g, '')
      .replace('<img', '<img loading="lazy" decoding="async"'));
}

// With JavaScript on, the copy stays hidden and React replaces it, so pages
// look and animate exactly as before. Without it, the copy is the page.
export const STATIC_GUARD = '<script>document.documentElement.classList.add("js")</script>\n<style>.js [data-prerendered]{display:none}</style>';

export function insertStaticContent(html, content) {
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error('Could not find an empty #root to fill.');
  return html
    .replace(empty, () => `<div id="root"><div data-prerendered>${staticContent(content)}</div></div>`)
    .replace('</head>', () => `${STATIC_GUARD}\n</head>`);
}
