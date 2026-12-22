// Turns a brand's data into the two files that travel with it: CSS variables,
// and plain-language notes an AI tool can follow. Runs at build time.
import { ratio, useFor as usableFor } from "./contrast.js";

const list = (items) => items.map((item) => `- ${item}`).join("\n");
const table = (head, rows) => [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");

export function brandCss(brand) {
  const lines = brand.color.scales.flatMap(({ steps }) => steps.map(({ token, hex }) => `  --${token.replace("/", "-")}: ${hex};`));
  const fonts = (brand.type?.faces ?? []).map(({ name, css }) => `  --font-${name.toLowerCase().replaceAll(" ", "-")}: ${css};`);
  return `/* ${brand.name} colors and type. ${brand.url} */\n:root {\n${[...lines, ...fonts].join("\n")}\n}\n`;
}

export function brandMarkdown(brand) {
  const { color, type, mark, character, controls, story } = brand;
  const parts = [
    `# ${brand.name} brand notes`,
    `Follow these rules when you design, write or build anything for ${brand.name}. Use the exact values below. If something isn't covered, ask instead of inventing it.`,
    `- Brand page: ${brand.url}\n- Figma: ${brand.figma}`,
  ];
  if (story) parts.push(`## Story\n\n${story.paragraphs.join("\n\n")}`);
  if (mark) parts.push(`## Logo\n\n${list(mark.rules)}`);
  if (character) parts.push(`## Character\n\n${list(character.rules)}`);
  parts.push(`## Main colors\n\nContrast is measured on ${color.groundName} (${color.ground}).\n\n${table(["Name", "Hex", "Token", "Job", "Contrast", "Can be used for"], color.anchors.map((c) => [c.title, c.hex, c.token, c.job, `${ratio(c.hex, color.ground)}:1`, usableFor(c.hex, color.ground)]))}`);
  if (color.roles) parts.push(`## Color roles\n\n${color.rolesNote}\n\n${table(["Role", "Light", "Dark"], color.roles)}`);
  if (color.scales) parts.push(`## Full scales\n\n${color.scales.map(({ name, steps }) => `- **${name}**: ${steps.map(({ step, hex }) => `${step} ${hex}`).join(", ")}`).join("\n")}`);
  if (type) parts.push(`## Type\n\n${list(type.faces.map((f) => `**${f.name}**: ${f.use}`))}\n\n${table(["Style", "Size (px)", "Face"], type.sizes)}`);
  if (controls) parts.push(`## Controls and motion\n\n${list(controls.rules)}`);
  return `${parts.join("\n\n")}\n`;
}
