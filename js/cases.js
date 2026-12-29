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
     mailer — singlefold mailers: items [{ cap, cover, spread, inside, outside }]: the cover and the opened spread side by side;
              either opens the fold in the viewer (pieces.js), which swings from the cover to the spread and turns over
              to the mail panel. inside / outside are the full flat sheets, the outside's top half the mail panel.
     icons  — icon sets: items [{ src, cap }] (svg strips) on a band of `bg`.
     A web page can instead be { name, live: 'key' }: a full-length page image with its animations laid back on top,
              from LIVE_PAGES below (desktop + phone). It scrolls inside the frames and opens full size in the viewer.
   Every piece opens bigger in the zoom viewer. An optional larger file for the viewer: `hi` on a print or ad item, `deskHi` / `mobHi` on a web page
   (for a full-length page screenshot, so the viewer shows the whole page, not just the top). */
const CASES = (() => {
  const GL = 'img/work/greenlight/', GP = 'img/work/gangplank/', TY = 'img/work/titanium/', SC = 'img/work/sams/';
  return {
    greenlight: {
      title: 'Greenlight Analytics', color: 0, logo: 'img/logos/greenlight.svg', logoBg: '#132638', logoSize: 54, logoNudge: -4,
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
        { kind: 'web', label: 'The Website', note: 'Full Pages, Animations Included', pages: [
          { name: 'Home', live: 'home' },
          { name: 'What We Offer', live: 'offer' },
          { name: 'Data Pulse', live: 'pulse' },
          { name: 'Dashboard', live: 'dash' },
          { name: 'Contact', live: 'contact' }
        ] },
        { kind: 'trio', label: 'Interactions, Icons & Animations',
          interaction: { label: 'Interactions', closed: GL + 'dd-closed.webp', open: GL + 'dd-open.webp', cap: 'Dropdown, Closed & Open' },
          icons: { label: 'Icons', bg: '#112230', items: ['map', 'brain', 'glass', 'genres', 'target', 'star'].map(n => ({ src: GL + 'icon-' + n + '.svg', cap: n })) },
          anim: { label: 'Animations', src: GL + 'lines', cap: 'The Line Animation' } }
      ]
    },
    gangplank: {
      title: 'Gangplank Pub & Grub', color: 1, logo: 'img/logos/gangplank.svg', logoBg: '#FFFFFF', logoFull: true, logoSize: 100,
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
        { kind: 'print', label: 'The Logo', cat: 'brand', items: [
          { src: GP + 'logo-sheet-light.webp', cap: 'On A Light Background', wide: true },
          { src: GP + 'logo-sheet-dark.webp', cap: 'On A Dark Background', wide: true }
        ] },
        { kind: 'table', label: 'Around The Bar', bg: GP + 'table/bg', items: [
          { src: GP + 'table/shirts', cap: 'T-Shirts' },
          { src: GP + 'table/special', cap: 'Tabletop Special' },
          { src: GP + 'table/sticker', cap: 'Sticker' }
        ] },
        { kind: 'pair', label: 'Business Cards and Menu', sets: [
          { kind: 'cards', label: 'Business Cards', back: GP + 'card-1.webp', front: GP + 'card-2.webp' },
          { kind: 'phone', label: 'Menu', src: GP + 'menu-2x.webp', hi: GP + 'menu-hi.webp', cap: 'Menu' }
        ] }
      ]
    },
    'titanium-yoga': {
      title: 'Titanium Yoga', color: 6, logo: 'img/logos/titanium-yoga.svg', logoBg: '#005677', logoSize: 54, logoRot: 5,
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
        { kind: 'web', label: 'The Website', note: '12 Full Pages, Tons of Icons', pages: [
          { name: 'Home', live: 'ty-home' },
          { name: 'Founder’s Story', live: 'ty-ashley' },
          { name: 'The Studio', live: 'ty-studio' },
          { name: 'Schedule', live: 'ty-schedule' },
          { name: 'Luxury Retreats', live: 'ty-retreats' },
          { name: 'Retreat: Tucson, AZ', live: 'ty-tucson' },
          { name: 'Teacher Training', live: 'ty-training' },
          { name: 'Virtual Classes', live: 'ty-virtual' },
          { name: 'Blog Post', live: 'ty-blog' },
          { name: 'Pricing & FAQs', live: 'ty-pricing' },
          { name: 'New Member Special', live: 'ty-special' },
          { name: 'Contact', live: 'ty-contact' }
        ] },
        { kind: 'logoIcons', label: 'Logo Design',
          logo: { label: 'Logo Design', src: TY + 'logo-full-white.svg', bg: '#005677', cap: 'Titanium Yoga logo' },
          icons: { label: 'Icons', bg: '#FFFFFF', rows: [{ src: TY + 'icons-1.svg', w: 4960 }, { src: TY + 'icons-2.svg', w: 4580 }] } },
        { kind: 'strip', label: 'Brand In Action', items: [
          { src: TY + 'studio-wall.webp', cap: 'The Studio Wall', a: 1264 / 704 },
          { src: TY + 'shirt.webp', cap: 'Shirt', a: 1 },
          { src: TY + 'hat.webp', cap: 'Hat', a: 1 }
        ] }
      ]
    },
    'sams-club': {
      title: 'Sam’s Club', color: 5, logo: 'img/logos/sams-club.svg', logoBg: '#0067A0',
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
        'Compared to the control group, the audience we reached joined at a 2.25x higher rate, without increasing the CPA (cost per acquisition) for a new member.',
        'In other words, more than twice as many new members for the same cost each. The testing also showed which messages and designs worked best for each audience, giving the team insights they could carry into future campaigns.'
      ],
      callout: { kind: 'stat', big: '2.25x', text: 'Higher join rate than the control group, with no increase in the cost per new member' },
      sets: [
        { kind: 'web', label: 'Landing Pages', pages: [
          { name: 'All The Savings', live: 'sc-bulk' },
          { name: 'Hosting Season', live: 'sc-hh' },
          { name: 'Naughty Or Nice', live: 'sc-costco' }
        ] },
        { kind: 'mailer', label: 'Mailers', items: [
          { cap: 'Host A Party Mailer', cover: SC + 'mailer-hh-cover.webp', spread: SC + 'mailer-hh-inside-sm.webp', inside: SC + 'mailer-hh-inside.webp', outside: SC + 'mailer-hh-outside.webp' },
          { cap: 'Find The Joy Mailer', cover: SC + 'mailer-costco-cover.webp', spread: SC + 'mailer-costco-inside-sm.webp', inside: SC + 'mailer-costco-inside.webp', outside: SC + 'mailer-costco-outside.webp' }
        ] },
        { kind: 'ads', label: 'Digital Ads', scale: .66, top: true, stack: ['336x280', '300x250'], flights: [   // a touch smaller than usual so the social ad and the skyscrapers share a row
          { name: 'Buy In Bulk Flight', ads: [{ size: '1200x628', src: SC + 'ad-crackers-social' }, { size: '160x600', src: SC + 'ad-crackers-sky.gif' }, { size: '300x600', src: SC + 'ad-crackers-tall.gif' }, { size: '728x90', src: SC + 'ad-crackers-leader.gif' }, { size: '336x280', src: SC + 'ad-crackers-rect.gif' }, { size: '300x250', src: SC + 'ad-crackers-med.gif' }] },
          { name: 'Diapers Flight', ads: [{ size: '1200x628', src: SC + 'ad-diapers-social' }, { size: '160x600', src: SC + 'ad-diapers-sky.gif' }, { size: '300x600', src: SC + 'ad-diapers-tall.gif' }, { size: '728x90', src: SC + 'ad-diapers-leader.gif' }, { size: '336x280', src: SC + 'ad-diapers-rect.gif' }, { size: '300x250', src: SC + 'ad-diapers-med.gif' }] }
        ] }
      ]
    }
  };
})();
/* LIVE PAGES: full-length page images rendered from the saved site, with the moving lines rebuilt in CSS on top.
   w, h:    the page's width and height in CSS pixels as rendered (1440 desktop, 390 phone).
   layers:  [kind, left, top, width, height (in % of the page), then the line element's own box in % of that area, mask].
            kind is one of the site's four line styles (see .ln-* in css/case.css); the mask is a PNG of exactly
            where that layer shows, with anything that sits on top of it (text, cards, buttons) cut out.
   dir:     a folder other than LIVE_DIR (Titanium Yoga's pages, which have no moving parts).
   fix:     the page's fixed Book Your Visit tab and chat bubble, pinned to the bottom corners of the desktop view as it scrolls.
   reveals: the Dashboard's movie stills: s = the section in % of the page, c = the card above the lines
            [left, top, right, bottom] in % of the section. */
const LIVE_DIR = 'img/work/greenlight/pages/';
const LIVE_PAGES = {
  'home-d': {"w":1440,"h":2698,"layers":[["hlines",15.2778,17.0497,69.4444,18.3099,0.05,0.0917,99.9,99.5951,"home-d-mask0.png"],["tlines",12.6389,12.7502,74.7222,3.2617,0.0,1.7223,100.0,97.7273,"home-d-mask1.png"],["vmaskr",58.3333,37.2128,41.6667,9.6368,0.0,0.5589,250.0,99.2308,"home-d-mask2.png"],["aright",31.8056,75.3645,10.3704,3.9535,0.0,0.0,100.0,100.0,"home-d-mask3.png"],["aleft",57.8241,75.3645,10.3704,3.9535,0.0,0.0,100.0,100.0,"home-d-mask4.png"]],"reveals":[]},
  'home-m': {"w":390,"h":4993,"layers":[["hlines",0.0,13.8193,100.0,9.8939,-78.0769,0.0633,256.1538,99.5951,"home-m-mask0.png"],["tlines",3.0769,7.2101,93.8462,2.7639,0.0,0.1812,100.0,99.7056,"home-m-mask1.png"],["vmaskr",0.0,31.4841,100.0,5.0471,-76.9231,0.5952,384.6154,99.2063,"home-m-mask2.png"],["adown",36.4103,77.4685,27.4359,2.9842,0.0,0.0,100.0,100.0,"home-m-mask3.png"],["aup",36.4103,83.0563,27.4359,2.9842,0.0,0.0,100.0,100.0,"home-m-mask4.png"]],"reveals":[]},
  'offer-d': {"w":1440,"h":2108,"layers":[["tlines",8.75,68.4061,44.3056,4.1746,0.1567,2.2372,99.6865,97.7273,"offer-d-mask0.png"],["smask",34.4444,2.6565,59.5833,19.7343,0.1166,-4.3269,99.7669,193.5096,"offer-d-mask1.png"]],"reveals":[]},
  'offer-m': {"w":390,"h":3263,"layers":[["tlines",3.0769,61.232,93.8462,4.2905,0.0,1.3281,100.0,98.2812,"offer-m-mask0.png"],["smask",12.8205,3.3098,87.1795,13.3619,0.0,0.2509,251.7647,184.633,"offer-m-mask1.png"]],"reveals":[]},
  'pulse-d': {"w":1440,"h":5842,"layers":[["smask",0.0,1.8829,100.0,3.4577,-15.9375,0.0,131.875,100.0,"pulse-d-mask0.png"]],"reveals":[]},
  'pulse-m': {"w":390,"h":11053,"layers":[["smask",0.0,1.14,100.0,1.8457,-193.4615,0.5362,486.9231,99.0196,"pulse-m-mask0.png"]],"reveals":[]},
  'dash-d': {"w":1440,"h":4269,"layers":[["vmask",0.0,4.2633,45.2778,6.0436,-45.3988,0.0,145.3988,100.0,"dash-d-mask0.png"]],"reveals":[{"s":[0.0,32.2704,100.0,18.974],"c":[9.306,37.654,38.194,94.074]},{"s":[0.0,51.2444,100.0,18.974],"c":[61.806,37.654,90.694,94.074]},{"s":[0.0,70.2184,100.0,18.974],"c":[9.306,37.654,38.194,94.074]}]},
  'dash-m': {"w":390,"h":4689,"layers":[["vmask",0.0,4.308,100.0,5.5022,-91.2821,0.0,243.0769,100.0,"dash-m-mask0.png"]],"reveals":[{"s":[0.0,35.4497,100.0,17.2745],"c":[5.128,31.481,94.872,94.074]},{"s":[0.0,52.7241,100.0,17.2745],"c":[5.128,31.481,94.872,94.074]},{"s":[0.0,69.9986,100.0,17.2745],"c":[5.128,35.679,94.872,94.074]}]},
  'contact-d': {"w":1440,"h":1350,"layers":[["hlines",15.2778,4.1481,69.4444,34.5185,0.05,-5.794,99.9,105.5794,"contact-d-mask0.png"],["tlines",8.75,42.5185,44.3056,6.3704,0.1567,0.0,99.6865,100.0,"contact-d-mask1.png"]],"reveals":[]},
  'sc-bulk-d': {"w":1440,"h":3980,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'sc-bulk-m': {"w":390,"h":3596,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'sc-hh-d': {"w":1440,"h":3977,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'sc-hh-m': {"w":390,"h":3495,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'sc-costco-d': {"w":1440,"h":4316,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'sc-costco-m': {"w":390,"h":3545,"layers":[],"reveals":[],"dir":"img/work/sams/pages/"},
  'ty-home-d': {"w":1440,"h":4729,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-home-m': {"w":390,"h":7202,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-ashley-d': {"w":1440,"h":4877,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-ashley-m': {"w":390,"h":5625,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-studio-d': {"w":1440,"h":5683,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-studio-m': {"w":390,"h":8708,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-schedule-d': {"w":1440,"h":6196,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-schedule-m': {"w":390,"h":6276,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-retreats-d': {"w":1440,"h":6761,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-retreats-m': {"w":390,"h":4495,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-tucson-d': {"w":1440,"h":9986,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-tucson-m': {"w":390,"h":7789,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-training-d': {"w":1440,"h":4991,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-training-m': {"w":390,"h":6682,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-virtual-d': {"w":1440,"h":2695,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-virtual-m': {"w":390,"h":5021,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-blog-d': {"w":1440,"h":4643,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-blog-m': {"w":390,"h":5916,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-pricing-d': {"w":1440,"h":6416,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-pricing-m': {"w":390,"h":8749,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-contact-d': {"w":1440,"h":2232,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-contact-m': {"w":390,"h":2955,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'ty-special-d': {"w":1440,"h":2895,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/","fix":true},
  'ty-special-m': {"w":390,"h":4774,"layers":[],"reveals":[],"dir":"img/work/titanium/pages/"},
  'contact-m': {"w":390,"h":1853,"layers":[["hlines",0.0,4.1015,100.0,25.1484,-78.0769,-5.794,256.1538,105.5794,"contact-m-mask0.png"],["tlines",3.0769,31.0847,93.8462,7.5553,0.0,1.1384,100.0,98.2812,"contact-m-mask1.png"]],"reveals":[]},
};

const CASE_ORDER = ['greenlight', 'gangplank', 'titanium-yoga', 'sams-club'];
