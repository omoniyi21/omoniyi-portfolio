// Image backings for the studio projects, one per study in turn.
export const cardTints = ["lavender", "pink", "sky", "peach"].map(tone => `var(--color-${tone}-100)`);

// Paper tones for the Work page cards. Each is a sheet (tint), the burn
// darkening its edges (wash, mid, edge) and the line around its screenshot.
const fade = (color, percent) => `color-mix(in srgb, var(--color-${color}) ${percent}%, transparent)`;
const tone = (tint, line, wash, mid, edge) => ({
  "--card-tint": `var(--color-${tint})`,
  "--card-line": `var(--color-${line})`,
  "--card-burn-wash": wash,
  "--card-burn-mid": mid,
  "--card-burn-edge": edge,
});

export const cardTones = {
  lavender: tone("lavender-100", "lavender-500", fade("lavender-700", 16), fade("lavender-600", 28), fade("lavender-500", 30)),
  pink: tone("pink-100", "pink-500", fade("pink-700", 16), fade("pink-600", 28), fade("pink-500", 30)),
  sky: tone("sky-100", "sky-500", fade("sky-800", 12), fade("sky-700", 20), "var(--shadow-tint-22)"),
  peach: tone("peach-100", "peach-500", fade("peach-700", 16), fade("peach-600", 28), fade("peach-500", 30)),
  butter: tone("butter-100", "butter-500", fade("butter-300", 16), fade("butter-400", 28), fade("butter-500", 30)),
};

// Each project keeps one tone: its Work page card and the lines on its case study.
const projectTones = {
  house: "lavender",
  "library-of-congress": "pink",
  "copyright-accounting": "sky",
  usda: "peach",
  athletico: "butter",
  "sultry-tips": "pink",
  "wedding-identity": "peach",
  "portfolio-ecosystem": "lavender",
};
export const toneFor = slug => cardTones[projectTones[slug] ?? "lavender"];
