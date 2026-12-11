// Visual & illustration archive. Earlier OMDesigns-era pieces, shown as supporting
// range for the studio rather than as full case studies.
const piece = (image, title, kind, role, body, extra = {}) => ({ image, title, kind, role, body, ...extra });

export const visualWork = {
  slug: 'visual',
  title: 'Drawn by hand, built for a brief.',
  summary:
    'Before product design had a name on my résumé, it was OMDesigns: illustration, hand lettering, and graphics for events and brands. That practice grew into Omoniyi Studio. These pieces show the visual side of the same designer: building a scene, setting type, and making a layout carry a mood.',
  // Brand projects with a full case study. These lead the page.
  projects: [
    { slug: 'sultry-tips', image: 'sultry-hero', feature: true, kind: 'Logo & custom lettering', title: 'Sultry Tips',
      body: 'A mark for a Carrollton nail artist who ruled out brushes, drills, and paint. Hand-drawn letters inflated in Illustrator read as fresh polish instead. Still her logo two years on.',
      alt: 'Glossy red three-dimensional lettering that reads Sultry Tips.' },
    { slug: 'wedding-identity', image: 'wedding-emblem-cream', kind: 'Illustration & identity', title: 'Wedding identity',
      body: 'An original emblem, keepsakes, and décor for a wedding weekend that brings together Black American and Armenian heritage.',
      alt: 'A red pomegranate emblem drawn inside an arch.' },
    { slug: 'portfolio-ecosystem', image: 'portfolio-hiring', kind: 'Brand architecture', title: 'The Stardust System',
      body: 'A portfolio, a design studio, and a UI kit practice with distinct identities and shared foundations.',
      alt: 'The homepage of this portfolio.' },
  ],
  groups: [
    {
      label: 'Scenes',
      pieces: [
        piece('visual-facades', 'Façades', 'Original illustration', 'Illustration',
          'Three buildings pressed into one frame, each window a glimpse of a different interior: a pendant lamp, a still-life on the wall, a gallery wall through a round window. Watercolor wash keeps the linework soft.'),
        piece('visual-paneled-room', 'Paneled room', 'Original illustration', 'Illustration',
          'A flat, front-on interior where hand-drawn woodgrain carries the texture, which lets every object on the shelves stay simple and easy to read.'),
        piece('visual-omdesigns-hallway', 'OMDesigns, coming soon', 'Original illustration', 'Illustration & lettering',
          'The launch announcement for OMDesigns: a hallway of lockers, banners, and a loading screen, with small in-jokes for anyone who looks twice.'),
        piece('visual-porch-swing', 'Porch swing', 'Original illustration', 'Illustration',
          'A perspective study with a watercolor sky. The warm wood and the cool wash do the work of setting a quiet mood, so the scene needs no figure in it.'),
      ],
    },
    {
      label: 'Lettering & identity',
      pieces: [
        piece('visual-breakfast-lettering', 'The most important part of the day', 'Illustration & hand lettering', 'Illustration & lettering',
          'A social piece for OMDesigns. Four lettering styles share one headline, and the message is hidden in the cereal bowl and the coffee.'),
      ],
    },
    {
      label: 'Event graphics',
      pieces: [
        piece('visual-zeta-omicron', 'Zeta Omicron, 45 years', 'Anniversary graphic', 'Graphic design',
          'My own chapter, and the kind of work where I learned design: in college, making graphics for my sisters’ events. Pink and green, archival photography, and ribbon lettering carrying the three words the anniversary stood for.'),
        piece('visual-all-surgeons-day-2025', 'ACS Metropolitan Washington DC Chapter', 'Conference series', 'Graphic design',
          'A repeat client that came to me through my sister. Each event gets its own photo and headline, but the structure stays the same: chapter mark up top, event essentials first, then the program and speakers. All Surgeons’ Day 2025 fits a full-day agenda and speaker list on one page. Joy in Surgery connects each panelist’s portrait to a short bio.',
          {
            set: [
              { image: 'visual-all-surgeons-day-2025', title: 'All Surgeons’ Day 2025', kind: 'Conference flyer' },
              { image: 'visual-joy-in-surgery', title: 'Joy in Surgery', kind: 'Keynote panel flyer' },
            ],
          }),
      ],
    },
  ],
};
