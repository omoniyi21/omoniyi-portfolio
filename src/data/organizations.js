import { stephenRecommendation, tylerRecommendation } from "./recommendations";

// The logo row in Vouched For, in order. `size` is the logo inside its ring,
// in pixels, as placed in Figma. A company with a recommendation opens it.
// `linked` draws a line to the next logo: Aretum is the company behind the
// House and Library of Congress work, so only those three are joined.
export const organizations = [
  { id: "aretum", name: "Aretum", logo: "/studio-logos/aretum.webp", size: [48, 48], rec: tylerRecommendation, linked: true },
  { id: "house", name: "U.S. House of Representatives", logo: "/studio-logos/house-seal.webp", size: [50, 50], linked: true },
  { id: "loc", name: "Library of Congress", logo: "/studio-logos/library-of-congress.png", size: [50, 37], rec: stephenRecommendation },
  { id: "birthright", name: "Birthright Africa", logo: "/studio-logos/birthright-africa.webp", size: [32, 50] },
  { id: "athletico", name: "Athletico", logo: "/studio-logos/athletico.webp", size: [50, 26] },
  { id: "usda", name: "USDA", logo: "/studio-logos/usda.png", size: [49, 49] },
  { id: "sultry", name: "Sultry Tips", logo: "/studio-logos/sultry-tips.webp", size: [62, 42] },
];
