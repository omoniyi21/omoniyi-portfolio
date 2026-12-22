// WCAG contrast between two hex colors, so the brand pages show measured
// numbers instead of typed ones.
const channel = (value) => {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

// What a color may do on a given ground. Rounded down, so 4.46 never passes as 4.5.
export const ratio = (a, b) => (Math.floor(contrast(a, b) * 10) / 10).toFixed(1);
export function useFor(a, b) {
  const value = contrast(a, b);
  if (value >= 4.5) return "Text";
  return value >= 3 ? "Large, UI" : "Fill";
}
