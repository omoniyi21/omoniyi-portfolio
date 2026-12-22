// The Stardust brand, as data. BrandPage draws the page from it and
// scripts/build-brand-files.mjs writes the downloads from it, so the page,
// the .css and the .md always say the same thing. A new brand is a new file
// in this shape; a section with nothing in it is left off the page.
//
// Hex values match src/styles/tokens/scales.css (scripts/tests/brand.test.mjs
// checks). Steps the site does not use yet come from the Figma color system.
const scale = (name, steps) => ({
  name,
  steps: steps.map(([step, title, hex]) => ({ step, title, hex, token: `${name}/${step}` })),
});

const scales = [
  scale("lavender", [[50, "selago", "#F7F4FD"], [100, "titan white", "#E9EBFF"], [200, "hawkes blue", "#D7D9FD"], [300, "melrose", "#BEC1FD"], [400, "melrose pl", "#A2A3FD"], [500, "medium purple", "#7569E3"], [600, "moody blue", "#685CD6"], [700, "indigo", "#5B4FC9"], [800, "east bay", "#3E3B7C"], [900, "port gore", "#262453"]]),
  scale("plum", [[50, "magnolia", "#F9F4FF"], [100, "blue chalk", "#F2E8FF"], [200, "fog", "#E7D2FE"], [300, "perfume", "#D5B9F4"], [400, "light wisteria", "#BE9DE1"], [500, "wisteria", "#A680CD"], [600, "affair", "#895CB2"], [700, "bossanova", "#75499D"], [800, "voodoo", "#53346F"], [900, "grape", "#361D4C"]]),
  scale("pink", [[50, "prim", "#FFF3F7"], [100, "seashell peach", "#FFE5ED"], [200, "pastel pink", "#FECDDE"], [300, "carnation pink", "#FFAAC9"], [400, "pink", "#FF8FBF"], [500, "charm", "#DA6797"], [600, "cadillac", "#B4537B"], [700, "rouge", "#A8396B"], [800, "camelot", "#692E47"], [900, "cocoa bean", "#451A2C"]]),
  scale("sky", [[50, "lily white", "#ECF9FF"], [100, "white ice", "#E6F5FB"], [200, "french pass", "#AEE7FC"], [300, "seagull", "#8CD3EE"], [400, "viking", "#64BBDA"], [500, "pelorous", "#31A2C5"], [600, "jelly bean", "#2785A2"], [700, "elm", "#1D6880"], [800, "te papa green", "#124C5F"], [900, "tiber", "#06303E"]]),
  scale("peach", [[50, "serenade", "#FFF5ED"], [100, "karry", "#FFE8D8"], [200, "peach cream", "#F9D4BB"], [300, "manhattan", "#F5C7A6"], [400, "peach whiskey", "#D4A27D"], [500, "twine", "#BE855B"], [600, "raw umber", "#9C6D4A"], [700, "ironstone", "#7B5539"], [800, "quincy", "#5B3E28"], [900, "cedar", "#3B2616"]]),
  scale("butter", [[50, "island spice", "#FFFCF0"], [100, "milk punch", "#FFFAD6"], [200, "wild rice", "#FFEE9D"], [300, "chenin", "#DAC876"], [400, "roti", "#C5AD51"], [500, "luxor gold", "#AE9134"], [600, "kumera", "#937421"], [700, "cape palliser", "#765A16"], [800, "bronze olive", "#59400A"], [900, "dark ebony", "#3A2705"]]),
  scale("ink", [[50, "pampas", "#FAFAFD"], [100, "catskills white", "#F0F0F3"], [200, "iron", "#E1E1E4"], [300, "french gray", "#CACACD"], [400, "santas gray", "#9D9DA7"], [500, "mid gray", "#66666F"], [600, "scarpa flow", "#5A5A63"], [700, "mako", "#41414A"], [800, "shark", "#2A2A32"], [900, "mirage", "#171717"]]),
];

const stardust = {
  slug: "stardust",
  name: "Stardust",
  url: "https://omoniyialimi.com/brand/stardust",
  eyebrow: "The Stardust system",
  title: "meet stardust",
  intro: "SD, for short. A little cosmic company for the ordinary, complicated, very human parts of making things. This is how she came to be, and the system that grew up around her.",
  figma: "https://www.figma.com/design/ZdQgGWYa2JVXtn57IIMShQ/Stardust---Dust---Notebook-%E2%80%94-Theme-History---Foundations",

  story: {
    title: "before she was SD",
    paragraphs: [
      "My site started as a traditional portfolio: selected work, an about page, a way to get in touch. Then my practice grew, and all of it had to belong to the same designer.",
      "So I treated the website like a product and gave it a character. There were rocks, faces, and several no’s. AI made the variations. I made the calls.",
      "She set the tone for everything after her: cream paper, plum ink, rosy craters, and a knowing little expression.",
    ],
    rule: "my design mind + taste. AI follows, and I call the shots.",
    pick: "this one, because she already looks like she’s judging you",
  },

  mark: {
    title: "the mark",
    intro: "My brand is my thoughts, so the logo is a margin note.",
    rules: [
      "The serif wordmark keeps the work at the center. The handwritten alimi makes it personal.",
      "They stay together, with the note tucked under the word.",
      "The logo is artwork, not a font. Changing the site’s type never redraws it.",
    ],
  },

  character: {
    title: "her moods",
    intro: "SD lives in the margins of the site. She follows a promising idea, pauses to think it through, and makes time for a good film.",
    rules: [
      "Let her live at the edges, with room around the words.",
      "Keep her proportions and her clear background.",
      "Describe her when she’s saying something. Hide her from screen readers when she’s only decoration.",
      "With motion off she stays still, and the page is still complete.",
    ],
  },

  color: {
    title: "color",
    intro: "Every color on the site comes from these. Pick one to copy its hex.",
    ground: "#FFFAD6",
    groundName: "butter canvas",
    anchors: [
      { title: "canvas", hex: "#FFFAD6", token: "butter/100", job: "the page" },
      { title: "paper", hex: "#FFFCF0", token: "butter/50", job: "cards and sheets" },
      { title: "main ink", hex: "#171717", token: "ink/900", job: "words" },
      { title: "quiet ink", hex: "#66666F", token: "ink/500", job: "supporting words" },
      { title: "lavender ink", hex: "#5B4FC9", token: "lavender/700", job: "links, buttons, focus" },
      { title: "lavender", hex: "#7569E3", token: "lavender/500", job: "the brand" },
      { title: "wash", hex: "#F7F4FD", token: "lavender/50", job: "hover" },
      { title: "plum", hex: "#75499D", token: "plum/700", job: "handwritten notes" },
      { title: "pink", hex: "#FF8FBF", token: "pink/400", job: "the one accent" },
      { title: "pink ink", hex: "#A8396B", token: "pink/700", job: "small pink words, errors" },
      { title: "sky", hex: "#E6F5FB", token: "sky/100", job: "the header paper" },
      { title: "peach", hex: "#F5C7A6", token: "peach/300", job: "tape and warmth" },
    ],
    scales,
    scalesNote: "Built in OKLCH around the colors above. Contrast is measured on the butter canvas. Text needs 4.5, large type and controls need 3, and fills are for surfaces and decoration.",
    rolesNote: "Design and code use the role, never the raw hex. The dark values are designed and not on the site yet.",
    roles: [
      ["page", "butter/100", "peach/800"],
      ["paper", "butter/50", "peach/900"],
      ["quiet panel", "lavender/50", "peach/700"],
      ["main text", "ink/900", "butter/50"],
      ["secondary text", "ink/500", "butter/100"],
      ["eyebrow", "lavender/700", "sky/200"],
      ["handwritten note", "plum/700", "pink/300"],
      ["pink text", "pink/700", "pink/300"],
      ["link", "lavender/700", "sky/200"],
      ["primary button", "lavender/700", "pink/400"],
      ["focus ring", "lavender/700", "pink/400"],
      ["error", "pink/700", "pink/300"],
      ["edge", "ink/200", "peach/700"],
      ["strong edge", "ink/300", "peach/600"],
    ],
  },

  type: {
    title: "type",
    intro: "Three voices. Sizes run from a phone to a desktop without a jump, and nothing goes under 12px.",
    faces: [
      { name: "Newsreader", family: "var(--font-family-display)", css: "\"Newsreader\", Georgia, serif", job: "says it", sample: "things i’m noticing", use: "Titles and headings, in lowercase." },
      { name: "Satoshi", family: "var(--font-family-body)", css: "\"Satoshi\", sans-serif", job: "explains it", sample: "Clear, useful, and human.", use: "Body copy, links, buttons and labels." },
      { name: "Caveat", family: "var(--font-family-personal)", css: "\"Caveat\", cursive", job: "scribbles in the margin", sample: "observing, always.", use: "Notes only. Never navigation." },
    ],
    sizes: [
      ["Page title", "48 to 80", "Newsreader 400"],
      ["Section heading", "40 to 64", "Newsreader 400"],
      ["Project title", "28 to 36", "Newsreader 500"],
      ["Card title", "22 to 28", "Newsreader 500"],
      ["Intro", "20", "Satoshi 400"],
      ["Body", "18", "Satoshi 400"],
      ["Caption", "14", "Satoshi 500"],
      ["Label", "12", "Satoshi 700"],
    ],
  },

  controls: {
    title: "paper and controls",
    intro: "These are the real ones, so press them.",
    rules: [
      "Hover fades or glides. It never snaps.",
      "Everyday motion takes 150 to 240ms. Brand moments get 320 to 700ms, one or two per page.",
      "Focus is always a 2px lavender ring.",
      "Everything you can tap is at least 44px.",
    ],
  },

  inUse: {
    title: "out in the world",
    shots: [
      { src: "/social/home.jpg", alt: "The homepage as a postcard on butter graph paper.", caption: "home", to: "/" },
      { src: "/social/work.jpg", alt: "The Work page with a lavender project card.", caption: "work", to: "/work" },
      { src: "/social/observations.jpg", alt: "The Observations page with a taped lavender sheet.", caption: "observations", to: "/observations" },
      { src: "/social/about.jpg", alt: "The About page on a glass card.", caption: "about", to: "/about" },
    ],
  },

  files: {
    title: "take it with you",
    intro: "The Figma file has the full history. The notes file teaches these rules to Claude or any other AI tool.",
  },
};

export default stardust;
