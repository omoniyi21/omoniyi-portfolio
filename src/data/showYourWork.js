// What's filed in the Show Your Work folders on the homepage. Only Discover
// is filled in so far; Design, Develop and Deliver stay closed until their
// stories are ready. Discover walks through the Copyright Office accounting
// discovery: an overview, then three pins, each tied to one visual on the
// folder's page. Copy here is Omoniyi's; keep it verbatim.

const BEFORE_FIGMA = "Before I open Figma, I want to know who this is for, what’s actually broken, and which rules I can’t bend.";

export const discoverFolder = {
  title: "Accounting Portal",
  eyebrow: "Library of Congress",
  client: "u.s. copyright office",
  logo: "/studio-logos/library-of-congress-clear.webp",
  link: { to: "/copyright-accounting", label: "read the discovery" },
  legacy: {
    src: "/case-studies/payments-legacy.webp",
    alt: "The legacy Siebel account screen: transactions above a payment allocation panel.",
  },
  steps: [
    {
      intro: { text: BEFORE_FIGMA },
      visual: "payment",
      caption: "Three ways to pay. Each one breaks differently.", // shows on the desktop page only
      note: { title: "Discovery is vital.", text: "Understanding and meeting user & stakeholder requirements are the first step to a great final product." },
      sections: [
        { heading: "The brief", text: "The Copyright Office was replacing Siebel, the legacy system behind its registration accounting. Payments arrive three ways: card at the walk-in public records office, online through Pay.gov, and checks mailed with an application. Each path has its own handoffs, checks and failure points. Before anyone redesigned the screens, someone had to understand how money actually moves through the office. That was my job." },
        { heading: "The work", text: "I led discovery. I set the questions and agenda for twice-weekly sessions with the accounting team, shaped direction with the PM, and mapped every payment path end to end: who touches it, which system it passes through, and what happens when it breaks." },
      ],
    },
    {
      // phones keep the opening line; the desktop page swaps it (as the frames do)
      intro: { text: BEFORE_FIGMA },
      sheetIntro: { lead: "So I followed the money.", text: "Demos with accounting helped to show how workflows work currently, and illustrated pain points from the disjointed connection of processes." },
      visual: "payment",
      caption: "Three ways to pay. Each one breaks differently.",
      note: { title: "Follow the money.", text: "Three ways in meant three ways for a payment to go wrong." },
      pin: { heading: "Follow the money", text: "I traced every payment path through the legacy Siebel views: account summary, transaction history and payment allocation." },
    },
    {
      intro: { text: BEFORE_FIGMA },
      visual: "legacy",
      caption: "Asked before I designed it. It was already there.",
      note: { title: "Ask first.", text: "The feature everyone wanted already existed, and needed to be prioritized." },
      pin: { heading: "Don’t rebuild what works", text: "The accounting team confirmed low-balance reminders already existed, so the effort went into making account health visible." },
    },
    {
      intro: { text: BEFORE_FIGMA },
      visual: "workspace",
      caption: "A hub that links to their portals. It takes nothing from them.",
      captionUnder: "workspace", // on the desktop page this note sits under the hub, not above it
      note: { title: "Discovery is vital.", text: "Taking a little more time to review the history of the project led to a positive result." },
      pin: { heading: "Stakeholder management", text: "Accounting got its own workspace and a dedicated team, with a weekly design check-in." },
      proof: "The Copyright Office was not only looking to improve their workflows, they needed to find a new home dedicated to their team’s work. The system needed to be better understood and rejoined as it was fragmented across the 8 silos in the Copyright Office. I led meetings with teams across engineering, accounting staff, PMs, and the Product Owner in order to develop buy-in. Through demos and continued discussion the first task of accounting discovery yielded a goal the accounting staff had been advocating for, for over the past several years.",
    },
  ],
};
