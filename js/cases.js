/* CASE STUDY PAGES: one template (case.html?p=<slug>) fills itself from these entries.
   Each case study is the same three chapters (Problem, Solution, Results) plus a list of design SETS.
   A set is one group of designs with a label and a kind, so every page uses the same building blocks
   even though each client has different things to show:
     web    — website pages. Each page: { name, desk, mob } (either may be missing). A path ending in a
              video name (no extension) plays .webm/.mp4 with a .jpg poster; otherwise it is an image.
              Visitors flip between pages with tabs, so a site can have any number of pages.
     ads    — digital ads, grouped by flight: { flights: [{ name, ads: [{ size: '300x600', src }] }] }.
              Ads show at their real proportions, so adding more sizes just adds more tiles.
     print  — flat pieces (logos, cards, menus, photos): items [{ src, cap, wide? }].
     mailer — folded mailers: items [{ cap, cover, inside }], shown side by side as outside + inside.
     icons  — icon sets: items [{ src, cap }] (svg strips) on a band of `bg`.
   Every piece opens bigger in the zoom viewer. An optional larger file for the viewer: `hi` on a print or ad item, `deskHi` / `mobHi` on a web page
   (for a full-length page screenshot, so the viewer shows the whole page, not just the top). */
const CASES = (() => {
  const GL = 'img/work/greenlight/', GP = 'img/work/gangplank/', TY = 'img/work/titanium/', SC = 'img/work/sams/';
  return {
    greenlight: {
      title: 'Greenlight Analytics', color: 0, logo: 'img/logos/greenlight.svg', logoBg: '#132638',
      tags: ['Web Design', 'UI Design', 'Motion'],
      lede: 'A cinematic website for a data analytics firm that works in the movies, built from one line of their brand guide.',
      problem: [
        'Greenlight Analytics is a data analytics firm that focuses on the entertainment sector. That means the movies! They live where two worlds meet: hard science and the magic of the silver screen. Their website needed to speak to both, feeling credible and data driven to the studio execs crunching numbers, while still carrying a little of the spark that makes people fall in love with film.',
        'They came to the table with a brand guide, but not a lot of imagery to build a site around. The challenge was to make something that felt cinematic without leaning on stock photos of popcorn and film reels.'
      ],
      solution: [
        'Ennio Morricone started with one sound to make a soundtrack, so I started with one element: the pattern of thin parallel lines from their brand guide. From that single motif I built out a 6 page website.',
        'I added an animation, looping in CSS, that brings the lines to life, buzzy and scientific at the same time, just like Greenlight’s data. The lines also emulate the shuddering frames of a film projector, so the story comes into clear focus once the lines clear the view. It’s a little metaphor for what Greenlight does for their clients: cutting through the noise until the picture is sharp.',
        'Because the motion is built in CSS rather than video, it stays light and quick to load, and it scales cleanly from a big desktop monitor down to a phone.'
      ],
      results: [
        'Greenlight got a site that looks and feels entirely their own, built from their brand rather than borrowed from a template. One small brand element became the whole visual system, which gives them a consistent look they can carry into future pages, presentations, or social graphics.',
        'The site tells their story in a way that’s memorable for an industry that runs on storytelling, and it does it without sacrificing the clarity a data company needs. That foundation paid off. With a professional, custom site in place, Greenlight went on to build a data-driven pitch, with a deck I also worked on, that a Top 5 streaming executive called “a masterclass of audience acquisition and analytics.” The pitch helped raise the film’s valuation and let the production team negotiate rights with the streaming services on an equal playing field.'
      ],
      callout: { kind: 'quote', text: 'A masterclass of audience acquisition and analytics.', by: 'A Top 5 streaming executive, on the pitch that followed' },
      sets: [
        { kind: 'web', label: 'The Website', note: '6 Pages', pages: [
          { name: 'Home', desk: GL + 'home-large', mob: GL + 'home-small' },
          { name: 'Capabilities', desk: GL + 'capabilities-med', mob: GL + 'capabilities-small' },
          { name: 'Tracking', desk: GL + 'tracking-med', mob: GL + 'tracking-small' },
          { name: 'Pulse', mob: GL + 'pulse-small' },
          { name: 'Contact', mob: GL + 'contact-small' }
        ] },
        { kind: 'icons', label: 'Icons', bg: '#112230', items: ['map', 'brain', 'glass', 'genres', 'target', 'star'].map(n => ({ src: GL + 'icon-' + n + '.svg', cap: n })) },
        { kind: 'print', label: 'Animations & UI', items: [
          { src: GL + 'lines', cap: 'The Line Animation', wide: true },
          { src: GL + 'dropdown-default.webp', cap: 'Dropdown, Closed' },
          { src: GL + 'dropdown-expanded.webp', cap: 'Dropdown, Open' }
        ] }
      ]
    },
    gangplank: {
      title: 'Gangplank Pub & Grub', color: 1, logo: 'img/logos/gangplank.svg', logoBg: '#FFFFFF', logoFull: true,
      tags: ['Logo Design', 'Branding', 'Collateral'],
      lede: 'A friendlier, flatter, far more flexible brand for a waterfront bar and grill, parrot included.',
      problem: [
        'The Gangplank Pub & Grub in St. Ignace is a casual bar and grill along the waterfront, overlooking the marina and scenic Mackinac Island. The restaurant has a laid-back setting and a fun loving vibe, and it deserved branding to match.',
        'Their existing logo used a highly detailed pirate, complete with peg leg and parrot, along with an over the top “pirate style” font. It had charm, but it simply didn’t work for modern use cases. All that detail turned to mush when it shrank down for a social avatar or a menu header, and it was a headache to reproduce on things like signage, shirts and cups.'
      ],
      solution: [
        'I developed a new logo that pays homage to the old one instead of throwing it overboard. The parrot lives on, redrawn in a new flat color style that stays crisp at any size and reproduces easily in one or a few colors.',
        'I paired it with type that feels seafaring without becoming too salty to be scalable: plenty of nautical personality, but clean enough to read from across the dock. From there I carried the new look through their collateral to really show the brand in action, and how every touchpoint can feel like the same easygoing place.'
      ],
      results: [
        'This project was created for a logo and branding design challenge. The new design gives the Gangplank a brand that feels as relaxed and welcoming as the restaurant itself, and it keeps the parrot, so it reads as an upgrade rather than a stranger.',
        'The simplified mark holds up at every size, from a tiny social icon to a big sign out front. Its flat colors and clean shapes also make it far easier and cheaper to print and embroider, so it can show up on menus, shirts and merch without losing anything along the way.'
      ],
      sets: [
        { kind: 'print', label: 'The Logo', items: [
          { src: GP + 'logos-light.webp', cap: 'On A Light Background' },
          { src: GP + 'logos-dark.webp', cap: 'On A Dark Background' },
          { src: GP + 'sticker.svg', cap: 'Sticker' }
        ] },
        { kind: 'print', label: 'Collateral', items: [
          { src: GP + 'card-light.webp', cap: 'Business Card, Light' },
          { src: GP + 'card-dark.webp', cap: 'Business Card, Dark' },
          { src: GP + 'menu.webp', cap: 'Menu' },
          { src: GP + 'tabletop.webp', cap: 'Tabletop Special' },
          { src: GP + 'shirts.webp', cap: 'T-Shirts' }
        ] }
      ]
    },
    'titanium-yoga': {
      title: 'Titanium Yoga', color: 6, logo: 'img/logos/titanium-yoga.svg', logoBg: '#005677',
      tags: ['Web Design', 'UX Design', 'Branding'],
      lede: 'A launch logo, and years later a 12+ page website and brand refresh built around it.',
      problem: [
        'Titanium Yoga’s founder found yoga on the road to recovery after a devastating accident. The name says it all: strength, resilience, and a body held together with a little titanium. When the studio launched, they needed a logo that could tell that story. I designed it for them, and it’s still the face of the studio today.',
        'More recently, Titanium Yoga came back for a brand new website. The site they launched with wasn’t one I designed, and the studio needed something bigger that could do real work: guide visitors to book a class or sign up as a new member without getting lost along the way. The brand also needed more to work with. A single logo can only stretch so far across a 12+ page site.'
      ],
      solution: [
        'The original logo uses nuts and bolts and bold geometric type for strength, and it stayed exactly as it was. Around it, I gave the brand a refresh: lighter, flowing accent fonts that capture the beauty and quiet of yoga, plus an expanded color palette to use throughout the rest of the branding. Together they read as sturdy and serene at the same time, just like the founder’s story.',
        'Then I designed the new website, with more than 12 pages and a huge set of custom branded iconography, so every amenity and feature has its own icon that matches the brand. The UX was built around two main goals, booking a class and becoming a member, with clear paths to both throughout the site.'
      ],
      results: [
        'Titanium Yoga kept the logo their community already knows, and gained a fuller brand system to carry it, with the fonts, colors and icons to make every page feel like theirs.',
        'The new website gives the studio a home that can grow with them, and it keeps visitors moving toward the two things that matter most: getting on the mat and joining the community.'
      ],
      sets: [
        { kind: 'web', label: 'The Website', note: '12+ Pages', pages: [
          { name: 'Home', desk: TY + 'home-large.webp' },
          { name: 'Training', desk: TY + 'training-med.webp' },
          { name: 'Studio', desk: TY + 'studio-med.webp' },
          { name: 'New To Yoga', mob: TY + 'pricing-small.webp' },
          { name: 'Founder’s Story', mob: TY + 'ashley-small.webp' }
        ] },
        { kind: 'icons', label: 'Icons', bg: '#FAF7F2', items: [{ src: TY + 'icons-1.svg', cap: 'Icon Set, Part 1' }, { src: TY + 'icons-2.svg', cap: 'Icon Set, Part 2' }] },
        { kind: 'print', label: 'Brand In Action', items: [
          { src: TY + 'shirt.webp', cap: 'Shirt' },
          { src: TY + 'hat.webp', cap: 'Hat' }
        ] }
      ]
    },
    'sams-club': {
      title: 'Sam’s Club', color: 5, logo: null, logoBg: '#52B1E8',
      tags: ['Web Design', 'Digital Ads', 'Mail Design'],
      lede: 'A holiday membership campaign across mail, social, digital and landing pages, tuned to three kinds of shopper.',
      problem: [
        'The lead up to the holidays is prime time for bulk shoppers, and Sam’s Club wanted to turn that season into new memberships. But “bulk shoppers” isn’t one audience. People join a warehouse club for very different reasons, and a one-size-fits-all message risks speaking to no one in particular.',
        'The campaign needed to find the people most likely to be persuaded, figure out what would actually move each of them, and do it without driving up the cost of acquiring each new member.'
      ],
      solution: [
        'Predictive modeling was used to identify persuadable prospective new members, who were divided into three groups: convenience motivated, price conscious, and one-stop shoppers.',
        'For these audiences I designed a full multichannel campaign: mailers, flights of social and digital ads, and landing pages built to drive sign ups for new members. Different messaging and designs were tested within each audience, so the convenience seekers, the bargain hunters and the one-stop shoppers each saw the version made to speak to them. Every piece, from the mailbox to the landing page, carried the same look so the campaign felt like one connected story wherever someone met it.'
      ],
      results: [
        'Compared to the control group, the audience we reached joined at a **2.25x higher rate**, without increasing the CPA (cost per acquisition) for a new member.',
        'In other words, more than twice as many new members for the same cost each. The testing also showed which messages and designs worked best for each audience, giving the team insights they could carry into future campaigns.'
      ],
      callout: { kind: 'stat', big: '2.25x', text: 'Higher join rate than the control group, with no increase in the cost per new member' },
      sets: [
        { kind: 'web', label: 'Landing Pages', pages: [
          { name: 'All The Savings', desk: SC + 'lp-bulk.webp' },
          { name: 'Hosting Season', desk: SC + 'lp-hh.webp' },
          { name: 'Naughty Or Nice', mob: SC + 'lp-costco-m.webp' }
        ] },
        { kind: 'mailer', label: 'Mailers', items: [
          { cap: 'Host A Party Mailer', cover: SC + 'mailer-hh-cover.webp', inside: SC + 'mailer-hh-inside.webp' },
          { cap: 'Find The Joy Mailer', cover: SC + 'mailer-costco-cover.webp', inside: SC + 'mailer-costco-inside.webp' }
        ] },
        { kind: 'ads', label: 'Digital Ads', flights: [
          { name: 'Buy In Bulk Flight', ads: [{ size: '300x600', src: SC + 'ad-crackers-tall.gif' }, { size: '336x280', src: SC + 'ad-crackers-rect.gif' }] },
          { name: 'Diapers Flight', ads: [{ size: '300x600', src: SC + 'ad-diapers-tall.gif' }, { size: '336x280', src: SC + 'ad-diapers-rect.gif' }] }
        ] }
      ]
    }
  };
})();
const CASE_ORDER = ['greenlight', 'gangplank', 'titanium-yoga', 'sams-club'];
