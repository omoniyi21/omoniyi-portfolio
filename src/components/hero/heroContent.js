// Everything the hero says and shows, per reader. The header's reading
// toggle picks the persona; the hero swaps which postcard is on top.

import house640 from "../../assets/images/work-slider/house-640.webp";
import house1200 from "../../assets/images/work-slider/house-1200.webp";
import loc640 from "../../assets/images/work-slider/loc-copyright-640.webp";
import loc1200 from "../../assets/images/work-slider/loc-copyright-1200.webp";
import athletico640 from "../../assets/images/work-slider/athletico-640.webp";
import athletico1200 from "../../assets/images/work-slider/athletico-1200.webp";
import sultry640 from "../../assets/images/work-slider/sultry-640.webp";
import sultry1200 from "../../assets/images/work-slider/sultry-1200.webp";
import visual640 from "../../assets/images/work-slider/visual-640.webp";
import visual1200 from "../../assets/images/work-slider/visual-1200.webp";
import emblem from "./wedding-emblem.svg";

// The picture cards. `pieces` are the product components that get
// "placed on the page" when a card comes to the top (motion): each has the
// slot it leaves empty (`slot`, painted in the screen's own color, a touch
// larger than the piece), the piece itself (`at`), its corner radius and
// when it drops in. All boxes are percent of the 1200x900 image:
// [left, top, width, height].
export const WORK = {
  house: {
    label: "U.S. House committee voting",
    title: "U.S. House · Committee voting",
    years: "2024–25",
    note: "paper votes to one digital record",
    to: "/house",
    small: house640,
    large: house1200,
    bg: "#E8EEF4",
    alt: "Committee Activity Portal home screen with referral and vote summaries",
    pieces: [
      { slot: [32.3, 37.8, 47.9, 26.0], at: [33.1, 38.6, 46.3, 24.4], radius: "3.2% / 8.2%", fill: "#ffffff", delay: 500 },
      { slot: [32.1, 64.8, 48.0, 26.3], at: [32.9, 65.6, 46.4, 24.7], radius: "3.2% / 8.2%", fill: "#ffffff", delay: 760 },
    ],
  },
  loc: {
    label: "Library of Congress copyright search",
    title: "Library of Congress · U.S. Copyright Office",
    years: "2025–26",
    note: "one way to search, everywhere",
    to: "/library-of-congress",
    small: loc640,
    large: loc1200,
    bg: "#E8EEF4",
    alt: "Copyright Office advanced search with search index and search term fields",
    pieces: [
      { slot: [9.64, 44.14, 25.34, 10.24], at: [10.44, 44.94, 23.74, 8.64], radius: "2px", fill: "#ffffff", delay: 500 },
      { slot: [33.8, 44.67, 33.14, 9.71], at: [34.6, 45.47, 31.54, 8.11], radius: "2px", fill: "#ffffff", delay: 760 },
    ],
  },
  athletico: {
    label: "Athletico patient onboarding",
    title: "Athletico · Patient onboarding",
    years: "2021–23",
    note: "the first step of care",
    to: "/athletico",
    small: athletico640,
    large: athletico1200,
    bg: "#E8EEF4",
    alt: "Athletico medical history step with treatment choices",
    pieces: [
      { slot: [7.37, 15.4, 89.9, 8.5], at: [8.17, 16.2, 88.3, 6.9], radius: "4px", fill: "#005495", delay: 500 },
      { slot: [53.95, 51.4, 34.7, 7.3], at: [54.75, 52.2, 33.1, 5.7], radius: "999px", fill: "#005495", delay: 820 },
    ],
  },
  sultry: {
    label: "Sultry Tips lettering",
    title: "Sultry Tips · Logo and lettering",
    years: "2024",
    note: "still her mark, two years later",
    to: "/sultry-tips",
    small: sultry640,
    large: sultry1200,
    bg: "#FFFFFF",
    alt: "Glossy red 3D lettering spelling Sultry Tips",
  },
  wedding: {
    label: "Wedding identity emblem",
    title: "Wedding identity · Creative direction",
    years: "2026",
    note: "two heritages, one emblem",
    to: "/wedding-identity",
    small: emblem,
    large: emblem,
    bg: "#FDF1EA",
    fit: "contain",
    alt: "Pomegranate and cowrie emblem in an arched frame",
  },
  visual: {
    label: "Illustration archive",
    title: "Illustration · OMDesigns archive",
    years: "",
    note: "where it started",
    to: "/visual",
    small: visual640,
    large: visual1200,
    bg: "#5a3a24",
    alt: "Illustrated room with a window, lamp and clothing rack",
  },
};

export const ORDER = {
  hiring: ["house", "loc", "athletico"],
  building: ["sultry", "wedding", "visual"],
};

export const COPY = {
  hiring: {
    title: "Sr. product designer",
    headline: "I find where complex systems lose people, and design the way back.",
    subtitle: "See how it went for the U.S. House, the Library of Congress and Athletico.",
    primary: { label: "See the case studies", to: "/work" },
    secondary: { label: "Read the résumé", to: "/resume" },
    ps: "Everything I make has the same goal: people should leave feeling more human.",
    addressee: "To: whoever's hiring",
  },
  building: {
    title: "Creative director",
    headline: "Good design is good hospitality. Let me show you around.",
    subtitle: "For artists and businesses whose brand stopped fitting the work. Bring it in, and we'll find what's in the way.",
    // These two cross into another space, through the space transition.
    primary: { label: "Tell me what isn't working", to: "/studio", tone: "studio" },
    secondary: { label: "Browse LaunchKit UI", to: "/uikit", tone: "ui" },
    ps: "My greatest talent is world building. Bring me yours.",
    addressee: "To: whoever's building a world",
  },
};

// "U.S. House · Committee voting · 2024–25"
export function caseCaption(id) {
  const work = WORK[id];
  return work.years ? `${work.title} · ${work.years}` : work.title;
}
