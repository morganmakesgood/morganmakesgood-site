/* Site content.
   Every gallery item gets: cat (web | brand | print | digital | other), tone (pos | neg),
   color (0-7, one of the eight palette colors, used later by the Secret Clubhouse),
   views (how many images or pages it opens to in the lightbox), and video:true for motion.
   A real piece also gets: colors (every palette color it shows up under in the fortune teller), thumb (the gallery
   card image), preview (a short silent loop that plays on the gallery card, path without extension, .webm + .mp4)
   and media ({ video: path without extension, for .webm + .mp4 + .jpg poster }, { videos: [...] } for several, or { images: [...] }). */

const PALETTE = [
  { name: 'Red', hex: '#E03B4B' },
  { name: 'Orange', hex: '#ED6933' },
  { name: 'Yellow', hex: '#F2C345' },
  { name: 'Green', hex: '#57BE57' },
  { name: 'Green', hex: '#306A59' },
  { name: 'Blue', hex: '#52B1E8' },
  { name: 'Purple', hex: '#904FDC' },
  { name: 'Black or white', hex: '#1C1C1C' }
];

const CYCLE_WORDS = ['websites', 'brands', 'graphics', 'digital', 'print'];

/* Fun facts in the hero, cycling every 6 seconds. */
const FUN_FACTS = [
  'My college portfolio was an AIGA award winner! As I recall, it was pretty stiff competition that year, too.',
  'That reminds me... As a kid, I was a 2x science fair winner. Was it mostly razzle dazzle from having the best designed boards and decks? Who can say??',
  'Affectionately known as The Lord of The Shapes. As in, Q: Why isn’t this layout working... A: You must seek counsel from The Lord of the Shapes.',
  'ITC Serif Gothic is my love language.\nThat and anything in green.',
  'Do you know what they call a Quarter Pounder with cheese in Paris... Just kidding, Tarantino has plenty of sites, back to facts about me.'
];

const CLIENTS = [
  'Farm Credit', 'Ford', 'The Cato Institute', 'Chemours', 'Causeway Solutions', 'Artist’s Equity',
  'Cummins', 'ASG Chemie', 'Sam’s Club', 'Veo', 'Parable', 'KwikTrip',
  'Nationwide Political Campaigns and Causes', 'Statewide Political Campaigns and Causes',
  'Local Political Campaigns and Causes', 'Advocacy Organizations of All Levels',
  'Charities and Non-Profits of All Levels'
];

/* Sites for the curved carousel: a looping screen recording (.webm/.mp4/.jpg) and full-page shots for the lightbox.
   Greenlight, Titanium Yoga and Sam's Club are case studies further down the page, so they are not repeated here. */
const WEBSITES = [
  { title: 'Campaign Website', meta: '10 Pages · Governor’s Race', color: 5,   // blue, for the Secret Clubhouse
    loop: 'img/sites/reichert-home',                                             // .webm + .mp4 + .jpg still
    shots: { desktop: 'img/sites/reichert-desktop.webp', mobile: 'img/sites/reichert-mobile.webp' } },   // full home page
  { title: 'Agency Website', meta: '8 Pages · Advertising Agency', color: 5, tags: [5, 2],   // blue + yellow, for the Secret Clubhouse
    loop: 'img/sites/majority-home',
    shots: { desktop: 'img/sites/majority-desktop.webp', mobile: 'img/sites/majority-mobile.webp' } },   // Digital services page
  { title: 'Advocacy Landing Page', meta: '1 Page · America 250', color: 0,      // red, for the Secret Clubhouse
    loop: 'img/sites/glac-home',
    shots: { desktop: 'img/sites/glac-desktop.webp', mobile: 'img/sites/glac-mobile.webp' } },
  { title: 'Advocacy Website', meta: '1 Page · Grand Penn Plan', color: 7,       // black, for the Secret Clubhouse
    loop: 'img/sites/grandpenn-home',
    shots: { desktop: 'img/sites/grandpenn-desktop.webp', mobile: 'img/sites/grandpenn-mobile.webp' } },  // mobile page rebuilt from the desktop design
  { title: 'Agency Website', meta: '8 Pages · Advertising Agency', color: 1, tags: [1, 4],   // orange + teal, for the Secret Clubhouse
    loop: 'img/sites/parable-home',
    shots: { desktop: 'img/sites/parable-desktop.webp', mobile: 'img/sites/parable-mobile.webp' },   // Data page, as designed
    // the Custom Audiences animation plays on top of the still, placed by fractions of the page image (x, y, width)
    anim: { src: 'img/sites/parable-audiences',
      desktop: { x: .13194, y: .60411, w: .375 }, mobile: { x: .16667, y: .52157, w: .79487 } } },
  { title: 'Coalition Website', meta: '2 Pages · Governor’s Race', color: 0, tags: [0, 5],   // red + blue, for the Secret Clubhouse
    loop: 'img/sites/dems-home',
    shots: { desktop: 'img/sites/dems-desktop.webp', mobile: 'img/sites/dems-mobile.webp' } },  // Democrats for Joe, form and testimonials restored
  { title: 'Advocacy Landing Page', meta: '1 Page · Email Sending Campaign', color: 1, tags: [1, 5],   // orange + blue, for the Secret Clubhouse
    loop: 'img/sites/bvp-home',
    shots: { desktop: 'img/sites/bvp-desktop.webp', mobile: 'img/sites/bvp-mobile.webp' } },  // from Morgan's PDFs, lock shown closed
  { title: 'Charitable Landing Page', meta: '1 Page · Driving Donations', color: 2, tags: [2, 5],   // yellow + blue, for the Secret Clubhouse
    loop: 'img/sites/pms-home',
    shots: { desktop: 'img/sites/pms-desktop.webp', mobile: 'img/sites/pms-mobile.webp' } },  // Seminarian page, from Morgan's PDFs
  { title: 'Organization Landing Page', meta: '1 Page · Issue Advocacy', color: 3, tags: [3, 6, 5],   // green + purple + blue, for the Secret Clubhouse
    loop: 'img/sites/wra-home',
    shots: { desktop: 'img/sites/wra-desktop.webp', mobile: 'img/sites/wra-mobile.webp' } },  // attainable housing page; mobile built from the desktop PDF
  { title: 'Campaign Website', meta: '1 Page · Countywide Race', color: 2, tags: [2, 5],   // yellow + blue, for the Secret Clubhouse
    loop: 'img/sites/cjt-home',
    shots: { desktop: 'img/sites/cjt-desktop.webp', mobile: 'img/sites/cjt-mobile.webp' } }   // CJ Thompson, from Morgan's PDFs; reveals match the live site
];

/* What I do. Copy from the current site. Each gets an animated doodle (see DOODLES in main.js). */
const SERVICES = [
  {
    n: '01', title: 'Web Design + UX', doodle: 'web', color: 5, badge: 2,
    body: 'I strive to create thoughtful, engaging digital experiences that balance the functional and the fantastic. I’m well seasoned in making things work under tight turnaround times and/or limited client assets. I enjoy the satisfaction of creating a good system that is responsive, intuitive, accessible, visually cohesive, and works from first draft to future changes.',
    highlight: ['Consulted with the dev team to create multiple templates and asset libraries in Figma which made things easier for everyone.', 'These templates, besides being the uniform starting point for every project, also helped designers who were less comfortable in Figma, or web design in general, to get started confidently.'],
    cat: 'web'
  },
  {
    n: '02', title: 'Brand + Logo Design', doodle: 'brand', color: 2, badge: 0,
    body: 'It is such a joy to get to work with clients to understand their needs, values, and vision, and then develop logos and brand identities that capture their vision, plus my expertise. From initial concepts to final brand elements, my goal is to create designs that are versatile, memorable, and meaningful.',
    highlight: ['Created a template and script to ensure that logos are posted seamlessly, with no embarrassing client handoff accidents like logoname_cmyk.png because someone needed caffeine.'],
    cat: 'brand'
  },
  {
    n: '03', title: 'Graphics Production', doodle: 'graphics', color: 0, badge: 6,
    body: 'Whether animated or static, I enjoy creating polished digital assets for social media, google ads, email campaigns, and other online platforms. With an eye for detail and consistency, I ensure every graphic is visually engaging, on-brand, and optimized within specs for its intended use.',
    highlight: ['Updated the Photoshop templates used for animated and static digital ads to use linked smart objects, cutting file sizes by sometimes as much as 80% while making future edits and changes faster and easier.', 'Created templates in Figma for animated and static digital ads.'],
    cat: 'digital'
  },
  {
    n: '04', title: 'Print Design', doodle: 'print', color: 6, badge: 3,
    body: 'From business cards to billboards, from simple flat pieces to complex folds and die cuts, I’ve made it all. Whether designing a quick one off piece or going in depth to create large on-brand booklets and promotional materials. I create polished, purposeful designs that communicate clearly, and capture attention. And mail design. Like so much mail design.',
    highlight: ['Cleaned up and reworked company InDesign templates for different sized mail pieces so that they have standard paragraph styles, no extraneous color swatches, and pre-styled legal disclaimers that flow and adjust with the text.'],
    cat: 'print'
  },
  {
    n: '05', title: 'And The Rest!', doodle: 'rest', color: 3, badge: 5,
    body: 'I love getting into the nitty gritty of the best way to organize a file, type system, or asset library. And I’m always excited by finding out the best ways to streamline processes to cut down on mistakes or repetitive tasks, as well as ways to incorporate new technologies that have measurable improvements.',
    highlight: ['Explored multiple web design tools to see what would be the best fit for the company’s workforce and workflow. Then led teaching and training to transition everyone over to designing in Figma.', 'Proud to be part of the exploratory team tasked with checking out new and different tools and technologies.'],
    cat: 'other'
  }
];

/* Four featured case studies. `page` is where each case study will live. */
const FEATURED = [
  { slug: 'greenlight', title: 'Greenlight Analytics', logo: 'img/logos/greenlight.svg', logoBg: '#132638',
    body: [
      'Greenlight Analytics is a data analytics firm that focuses on the entertainment sector. That means the movies!',
      'Ennio Morricone started with one sound to make a soundtrack, so I started with the pattern of thin parallel lines from their brand guide to make a 6 page website. I added an animation to loop in CSS that brings to life the buzzy and the scientific, like Greenlight’s data does. The lines are also used to emulate the shuddering frames of a film projector, bringing the story into clear focus once the lines clear the view, just like Greenlight’s data does.'
    ],
    tags: ['Web Design', 'UI Design', 'Motion'], color: 0, peg: 'greenlight' },   // was color 3 (green) before the pegboard
  { slug: 'gangplank', title: 'Gangplank Pub & Grub', peg: 'gangplank', logo: 'img/logos/gangplank.svg', logoBg: '#FFFFFF', logoFull: true,
    body: [
      'The Gangplank Pub & Grub in St. Ignace is a casual bar and grill along the waterfront, overlooking the marina and scenic Mackinac Island. The restaurant has a laid-back setting and a fun loving vibe, and deserved branding to match.',
      'Their existing logo used a highly detailed pirate, complete with peg leg and parrot, along with over the top “pirate style” looking font. It simply didn’t work for modern use cases. I developed a new logo for them that pays homage to the old one, letting the parrot live on in a new flat color style, and pairing it with type that feels seafaring without becoming too salty to be scalable.'
    ],
    tags: ['Logo Design', 'Branding', 'Collateral'], color: 1 },
  { slug: 'titanium-yoga', title: 'Titanium Yoga', logo: 'img/logos/titanium-yoga.svg', logoBg: '#005677',
    body: [
      'Inspired by the founder’s journey to yoga after a devastating accident, I created a logo and branding that utilizes nuts and bolts and bold geometric type for strength, with lighter flowing accent fonts that emulate the beauty and quiet of yoga.',
      'This large website includes more than 12 pages, a huge set of custom branded iconography, and drives users to book a class, or sign up as a new member.'
    ],
    tags: ['Web Design', 'UX Design', 'Branding'], color: 6, peg: 'titanium' },
  { slug: 'sams-club', title: 'Sam’s Club', logo: 'img/logos/sams-club.svg', logoBg: '#0067A0',
    body: [
      'For this campaign targeting bulk shoppers in the lead up to the holidays, I designed mailers, flights of social and digital ads, and landing pages that drove sign ups for new users.',
      'Predictive modeling was used to identify persuadable prospective new members, who were divided into three categories, convenience motivated, price conscious, and one-stop shoppers. Then different messaging and designs were tested within these audiences. Comparing the audience we reached to the control group, our audience joined at a 2.25x higher rate without increasing the CPA for acquiring a new member.'
    ],
    tags: ['Web Design', 'Digital Ads', 'Mail Design'], color: 5, peg: 'sams' }
];

/* PEGBOARDS: each case study's image is a pegboard laid out on an 845 × 620 grid (Morgan's mockup, in its points).
   Items: tab (tablet), phone, mailer (a singlefold: cover stacked on its inside), ad (pinned GIF),
   icons (an ink strip of line icons), strip (a pinned video strip), dropdown (a pinned card that opens on hover),
   polaroid (a photo in a white instant-print frame), sticker (a die-cut image, shadow follows its shape),
   note (a small ink caption: `lines` of text), marquee (a pinned paper strip whose `rows` of icons scroll in a loop:
   [svg, its width at icon height `ih`, top]; the second row runs the other way). Anything else is a flat print (a sheet, card or ad) with a soft shadow.
   A tab, phone or strip takes `video` (a path without extension: .webm, .mp4 and a .jpg poster) instead of `src`.
   x, y = top-left corner, w, h = size, r = tilt in degrees around that corner.
   Holders are the gold pegboard accessories: tabL (big tablet cradle), tabS (small tablet tab),
   phone (the phone ledge, a back piece behind the phone and a front piece over it), clip, pin. flip: 'x' or 'y'.
   Tags are the ink labels: [text, center x, center y, tilt]. */
const SAMS = 'img/work/sams/';
const GL = 'img/work/greenlight/';
const GP = 'img/work/gangplank/';
const TY = 'img/work/titanium/';
const PEGBOARDS = {
  greenlight: {
    items: [
      { t: 'tab', x: 39.7, y: 43.7, w: 407.5, h: 305.9, video: GL + 'home-large' },
      { t: 'tab', x: 154, y: 378.1, w: 257.5, h: 192.8, video: GL + 'capabilities-med' },
      { t: 'tab', x: 441, y: 378.1, w: 257.5, h: 192.8, video: GL + 'tracking-med' },
      { t: 'phone', x: 477.2, y: 46, w: 97, h: 208.1, video: GL + 'home-small' },
      { t: 'phone', x: 597.2, y: 46, w: 97, h: 208.1, video: GL + 'pulse-small' },
      { t: 'phone', x: 717.2, y: 46, w: 97, h: 208.1, video: GL + 'contact-small' },
      { t: 'phone', x: 715.2, y: 370, w: 97, h: 208.1, video: GL + 'tracking-small' },
      { t: 'phone', x: 38.4, y: 370, w: 97, h: 208.1, video: GL + 'capabilities-small' },
      { t: 'icons', x: 476, y: 272, w: 216.2, h: 38, bg: '#112230',
        icons: [['map', 24], ['brain', 24], ['glass', 21], ['genres', 24], ['target', 24], ['star', 24]].map(([n, h]) => [GL + 'icon-' + n + '.svg', h]) },
      { t: 'strip', x: 476, y: 322, w: 216, h: 31, video: GL + 'lines' },
      { t: 'dropdown', x: 706.6, y: 275.66, w: 113.9, h: 78.6, r: 2.39, src: GL + 'dropdown-default.webp', open: GL + 'dropdown-expanded.webp' }
    ],
    holders: [
      { s: 'tabL', x: 32, y: 269, w: 38, h: 88 }, { s: 'tabL', x: 419, y: 269, w: 37, h: 88, flip: 'x' },
      { s: 'tabS', x: 192, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 347, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 272, y: 370, w: 21, h: 22, flip: 'y' },
      { s: 'tabS', x: 479, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 634, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 559, y: 370, w: 21, h: 22, flip: 'y' },
      { s: 'phone', x: 472, y: 231, w: 108, h: 26 }, { s: 'phone', x: 592, y: 231, w: 108, h: 26 }, { s: 'phone', x: 712, y: 231, w: 108, h: 26 },
      { s: 'phone', x: 710, y: 555, w: 108, h: 26 }, { s: 'phone', x: 33, y: 555, w: 108, h: 26 },
      { s: 'pin', x: 577, y: 265, w: 14.5, h: 14.5 }, { s: 'pin', x: 571, y: 315, w: 14.5, h: 14.5 }, { s: 'pin', x: 757, y: 270, w: 14.5, h: 14.5 }
    ],
    tags: [['5 Page Website', 206.65, 35.8, -4.2], ['Icons', 641.05, 260.15, 1.15], ['Animations', 680, 355.4, -3.44]]
  },
  gangplank: {
    items: [
      { t: 'print', x: 32.82, y: 44, w: 362.35, h: 280, src: GP + 'logos-dark.webp' },
      { t: 'print', x: 421.93, y: 84.57, w: 168.53, h: 96.3, r: -2.917, src: GP + 'card-dark.webp' },
      { t: 'print', x: 416.59, y: 170.88, w: 168.53, h: 96.3, r: 3.925, src: GP + 'card-light.webp' },
      { t: 'polaroid', x: 95.49, y: 352.76, w: 211.6, h: 235.2, r: -1.776, src: GP + 'shirts.webp' },
      { t: 'print', x: 620.99, y: 43.43, w: 180.72, h: 251.13, r: -1.496, src: GP + 'tabletop.webp' },
      { t: 'print', x: 338.82, y: 301.67, w: 362.35, h: 280, r: 2.358, src: GP + 'logos-light.webp' },
      { t: 'sticker', x: 24, y: 373.9, w: 108.1, h: 108.1, src: GP + 'sticker.svg' },
      { t: 'phone', x: 717.5, y: 345.9, w: 97, h: 208.1, src: GP + 'menu-home.webp' },
      { t: 'note', x: 707, y: 565, w: 117.3, h: 27.5, r: .15, lines: ['This Project Was Created', 'For A Design Challenge'] }
    ],
    holders: [
      { s: 'clip', x: 160, y: 19, w: 109, h: 31 }, { s: 'clip', x: 660, y: 16, w: 110, h: 31 }, { s: 'clip', x: 461, y: 284, w: 109, h: 31 },
      { s: 'pin', x: 495.75, y: 168.25, w: 14.5, h: 14.5 }, { s: 'pin', x: 190.75, y: 342.75, w: 14.5, h: 14.5 },
      { s: 'phone', x: 712, y: 531, w: 108, h: 26 }
    ],
    tags: [['Dark Bg Logo', 228.6, 322.15, 4.08], ['Business Cards', 504.6, 56.9, 2.19], ['Tabletop Special', 746.75, 290.05, 2.19],
      ['Menu', 763.75, 332.05, -.59], ['T-Shirts', 88.7, 554.95, 4.08], ['Sticker', 72.05, 492.9, -5.84], ['Light Bg Logo', 525.75, 592.25, -2.29]]
  },
  titanium: {
    items: [
      { t: 'tab', x: 413, y: 39, w: 407.55, h: 305.9, src: TY + 'home-large.webp' },
      { t: 'tab', x: 154, y: 399.08, w: 257.45, h: 192.85, src: TY + 'training-med.webp' },
      { t: 'tab', x: 441, y: 399.08, w: 257.45, h: 192.85, src: TY + 'studio-med.webp' },
      { t: 'phone', x: 38.41, y: 391, w: 96.9, h: 208.05, src: TY + 'pricing-small.webp' },
      { t: 'phone', x: 715.22, y: 391, w: 96.9, h: 208.05, src: TY + 'ashley-small.webp' },
      { t: 'polaroid', x: 21.61, y: 38.08, w: 211.68, h: 235.2, r: -3.095, src: TY + 'shirt.webp' },
      { t: 'polaroid', x: 186.99, y: 42.26, w: 211.68, h: 235.19, r: 1.316, src: TY + 'hat.webp' },
      { t: 'marquee', x: 49.85, y: 305.27, w: 335.76, h: 64.6, r: .765, bg: '#FAF7F2', ih: 22,
        rows: [[TY + 'icons-1.svg', 4960 * 22 / 151, 7], [TY + 'icons-2.svg', 4580 * 22 / 151, 35.6]] }
    ],
    holders: [
      { s: 'tabL', x: 405, y: 265, w: 38, h: 87 }, { s: 'tabL', x: 792, y: 265, w: 37, h: 87, flip: 'x' },
      { s: 'tabS', x: 192, y: 578, w: 21, h: 22 }, { s: 'tabS', x: 347, y: 578, w: 21, h: 22 }, { s: 'tabS', x: 272, y: 391, w: 21, h: 22, flip: 'y' },
      { s: 'tabS', x: 479, y: 578, w: 21, h: 22 }, { s: 'tabS', x: 634, y: 578, w: 21, h: 22 }, { s: 'tabS', x: 559, y: 391, w: 21, h: 22, flip: 'y' },
      { s: 'phone', x: 33, y: 576, w: 108, h: 26 }, { s: 'phone', x: 710, y: 576, w: 108, h: 26 },
      { s: 'pin', x: 115.75, y: 25.75, w: 14.5, h: 14.5 }, { s: 'pin', x: 282.75, y: 36.75, w: 14.5, h: 14.5 },
      { s: 'pin', x: 40.75, y: 338.75, w: 14.5, h: 14.5 }, { s: 'pin', x: 380.75, y: 333.75, w: 14.5, h: 14.5 }
    ],
    tags: [['Logo Design', 191.5, 275.28, 1.13], ['Icons', 53.05, 330.14, -3.44], ['12 Page Website', 600.83, 369.63, -.43]]
  },
  sams: {
    items: [
      { t: 'tab', x: 39.7, y: 43.7, w: 407.5, h: 305.9, src: SAMS + 'lp-bulk.webp' },
      { t: 'tab', x: 562, y: 378.1, w: 257.5, h: 192.8, src: SAMS + 'lp-hh.webp' },
      { t: 'phone', x: 478.2, y: 145.3, w: 97, h: 208.1, src: SAMS + 'lp-costco-m.webp' },
      { t: 'mailer', x: 18.1, y: 385.9, w: 297.5, h: 192.4, r: -1.885, cover: SAMS + 'mailer-hh-cover.webp', inside: SAMS + 'mailer-hh-inside.webp' },
      { t: 'mailer', x: 499.85, y: 36.47, w: 297.6, h: 192.7, r: 1.724, cover: SAMS + 'mailer-costco-cover.webp', inside: SAMS + 'mailer-costco-inside.webp', delay: 2.6 },
      { t: 'ad', x: 343.56, y: 378.66, w: 94.05, h: 188.1, r: .445, src: SAMS + 'ad-crackers-tall.gif' },
      { t: 'ad', x: 444.7, y: 380.13, w: 94.05, h: 188.1, r: -1.31, src: SAMS + 'ad-diapers-tall.gif' },
      { t: 'ad', x: 596.95, y: 257.84, w: 96.07, h: 80.06, r: 2.27, src: SAMS + 'ad-crackers-rect.gif' },
      { t: 'ad', x: 706.7, y: 267.82, w: 95.91, h: 79.92, r: -.14, src: SAMS + 'ad-diapers-rect.gif' }
    ],
    holders: [
      { s: 'tabL', x: 32, y: 269, w: 38, h: 88 }, { s: 'tabL', x: 419, y: 269, w: 37, h: 88, flip: 'x' },
      { s: 'tabS', x: 600, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 755, y: 557, w: 21, h: 22 }, { s: 'tabS', x: 680, y: 370, w: 21, h: 22, flip: 'y' },
      { s: 'phone', x: 473, y: 330, w: 108, h: 27 },
      { s: 'clip', x: 119.85, y: 357.2, w: 109, h: 31 }, { s: 'clip', x: 599.4, y: 20, w: 109, h: 31 },
      { s: 'pin', x: 382, y: 372, w: 14.5, h: 14.5 }, { s: 'pin', x: 487, y: 372, w: 14.5, h: 14.5 },
      { s: 'pin', x: 640, y: 250, w: 14.5, h: 14.5 }, { s: 'pin', x: 752, y: 261, w: 14.5, h: 14.5 }
    ],
    tags: [['Landing Page', 321.25, 350.4, 4.07], ['LP', 475.2, 193.2, -9.3], ['LP', 814.4, 441.7, 9.1],
           ['Mailer', 255.1, 579, 1.6], ['Mailer', 513.1, 67, 1.6], ['Digital Ads', 441.4, 580.6, -.7], ['Digital Ads', 659.4, 354.6, -.7]]
  }
};

const TESTIMONIALS = [
  {
    name: 'Kasha Fahy', role: 'Brand & Consumer Marketing Director', color: 2, icon: 'cart', photo: 'img/people/kasha-fahy.webp',
    paras: ['Morgan combines artistic ability with practical judgment. We could talk through a creative idea, assess what was possible with the tools and resources available, and identify the best way forward. She is quick, sharp-witted, and perceptive, with an ability to assess a situation and make thoughtful decisions that keep projects moving.', 'While working with Morgan, her natural leadership was another quality I deeply respected. She recognized when to step in, how to prioritize competing needs, and when to delegate work across the team. In a department managing multiple projects each day, that combination of creative talent and clear judgment made her a valuable colleague.']
  },
  {
    name: 'CJ Thompson', role: 'COO of Majority Strategies & Baker County Commissioner', color: 5, icon: 'briefcase', photo: 'img/people/cj-thompson.webp',
    paras: ['I have been fortunate to get to work with Morgan from both sides of the desk, as her boss at Majority Strategies, and as a client during my successful campaign for county commissioner. I know Morgan to be a talented and reliable designer who consistently delivers high-quality work, handling complex and quick-turnaround web and print design projects with ease, all while helping her fellow designers whenever there is a problem to work through.', 'She is thoughtful about process and keen to step up and lead when something needs fixing. As an example, Morgan led the designers through a transition to using Figma; leading training, creating a sample project curriculum, helping designers one-on-one, and consulting with the dev team to create detailed template files to start each project with a structure in place that helps them bring sites live seamlessly. I know that Morgan will be a valuable asset to any creative team.']
  },
  {
    name: 'Cody O’Brosky', role: 'Creative Director at Daigle Creative', color: 3, icon: 'torch', photo: 'img/people/cody-obrosky.webp',
    paras: ['I’ve had the honor and pleasure to call Morgan a friend for over a decade. We went through the Graphic Design program at the University of North Florida together and worked side by side as creatives in the 2020 political season. Morgan is an old soul with a quick wit and a sharp mind. Her mix of curiosity, tenacity, and ingenuity make her a potent force of creativity in any situation.', 'She has always impressed me with her ability to take the lead, clearly define process with logic and reason, and deliver a damned good product while she’s at it. She’s a talented creative, she’s loyal to the people she works with, and she’s unapologetically genuine. I’d be glad to have her on my team any day.']
  }
];

/* color: the palette color of the category's badge (shown on every gallery card while "All" is picked); icon: see CAT_ICONS in main.js */
const CATS = [
  { id: 'all', label: 'All', color: 2 },   // only the picker's selected dot uses this one
  { id: 'web', label: 'Web', color: 3 },
  { id: 'brand', label: 'Branding', color: 6 },
  { id: 'print', label: 'Print', color: 0 },
  { id: 'digital', label: 'Digital & Motion', color: 1 },
  { id: 'other', label: 'Other', color: 5 }
];

/* Gallery pieces. */
const GW = 'img/gallery/';
const POL_LOGOS = [
  ['Assorted Political Candidates', [1, 2, 3, 4, 9, 6, 10]],
  ['Assorted Political Causes', [7, 8, 16, 12, 11]],
  ['Assorted Political Companies', [13, 14, 15, 5]]
];   // Benson MN, Campesi, Casch OH, Deering IL, Cusack Public Affairs, Duffy WI, Hudson's Voice OH, KY Tomorrow, Lowe VA, Moore OH, OSR OR, Protect Affordable Healthcare CT, SAFE, RS Strategies, Truth Corps Talk, TN Opportunity Coalition
const GALLERY = [
  { id: 'ag-advocacy-ad', title: 'Animated Social Ad', cat: 'digital', tone: 'pos', meta: 'Social Ad · Animation · Agriculture Advocacy',
    views: 1, video: true, color: 0, colors: [0, 5], thumb: GW + 'ag-advocacy-ad-thumb.webp',
    preview: GW + 'ag-advocacy-ad-preview', media: { video: GW + 'ag-advocacy-ad' } },
  { id: 'ag-mission-ad', title: 'Animated Mission Ad', cat: 'digital', tone: 'pos', meta: 'Social Ad · Animation · Agriculture Advocacy',
    views: 1, video: true, color: 3, colors: [3, 5], thumb: GW + 'ag-mission-ad-thumb.webp',
    preview: GW + 'ag-mission-ad-preview', media: { video: GW + 'ag-mission-ad' } },
  { id: 'ag-heritage-ads', title: 'Heritage Social Ad Flight', cat: 'digital', tone: 'pos', meta: 'Social Ad · Agriculture Advocacy',
    views: 2, color: 3, colors: [3, 5], thumb: GW + 'ag-heritage-1-thumb.webp', media: { images: [GW + 'ag-heritage-1.webp', GW + 'ag-heritage-2.webp'] } },
  { id: 'ag-committed-ad', title: 'Farmer Social Ad', cat: 'digital', tone: 'pos', meta: 'Social Ad · Agriculture Advocacy',
    views: 1, color: 3, colors: [3, 5], thumb: GW + 'ag-committed-thumb.webp', media: { images: [GW + 'ag-committed.webp'] } },
  { id: 'ag-innovation-ad', title: 'Innovation Social Ad Flight', cat: 'digital', tone: 'pos', meta: 'Social Ad · Agriculture Advocacy',
    views: 3, color: 3, colors: [3, 5], thumb: GW + 'ag-innovation-thumb.webp',
    media: { images: [GW + 'ag-innovation.webp', GW + 'ag-innovation-2.webp', GW + 'ag-innovation-3.webp'] } },
  { id: 'la-parish-ads', title: 'Animated Parish Ad Flight', cat: 'digital', tone: 'pos', meta: 'Social Ad · Industrial Advocacy · Animation',
    views: 2, video: true, color: 3, colors: [3, 5], thumb: GW + 'la-parish-1-thumb.webp',
    preview: GW + 'la-parish-1-preview', media: { videos: [GW + 'la-parish-1', GW + 'la-parish-2'] } },
  { id: 'in-energy-ads', title: 'Animated Display Ad Set', cat: 'digital', tone: 'pos', meta: 'Digital Ad · Energy Advocacy · Animation',
    views: 2, video: true, color: 3, colors: [3, 5], thumb: GW + 'in-energy-1-thumb.webp',
    preview: GW + 'in-energy-1-preview', media: { ar: 336 / 280, ars: [336 / 280, 160 / 600], ws: [336, 160], videos: [GW + 'in-energy-1', GW + 'in-energy-2'] } },
  { id: 'in-solar-ads', title: 'Energy Social Ad Flight', cat: 'digital', tone: 'pos', meta: 'Digital Ad · Energy Advocacy',
    views: 3, color: 3, colors: [3, 5], thumb: GW + 'in-solar-1-thumb.webp',
    media: { images: [GW + 'in-solar-1.webp', GW + 'in-solar-2.webp', GW + 'in-solar-3.webp'] } },
  { id: 'md-vote-ads', title: 'Early Vote Display Ad Flight', cat: 'digital', tone: 'pos', meta: 'Digital Ad Flight · Political Campaign · Animation',
    views: 8, video: true, color: 0, colors: [0, 5], thumb: GW + 'md-vote-1-thumb.webp', preview: GW + 'md-vote-1-preview',
    media: { ar: 336 / 280, ars: [336 / 280, 300 / 250, 300 / 600, 160 / 600, 320 / 480, 970 / 250, 728 / 90, 320 / 50], ws: [336, 300, 300, 160, 320, 970, 728, 320],   // native widths: the lightbox shows each at no more than 2x
      videos: [1, 2, 3, 4, 5, 6, 7, 8].map(n => GW + 'md-vote-' + n) } },
  { id: 'kwik-anim-ads', title: 'Kwik Star Animated Ad Flight', cat: 'digital', tone: 'pos', meta: 'Digital Ad Flight · Convenience Store · Animation',
    views: 3, video: true, color: 0, colors: [0], thumb: GW + 'kwik-anim-1-thumb.webp', preview: GW + 'kwik-anim-1-preview',
    media: { ar: 320 / 480, ars: [320 / 480, 320 / 480, 300 / 600], ws: [320, 320, 300], videos: [1, 2, 3].map(n => GW + 'kwik-anim-' + n) } },
  { id: 'kwik-social-ads', title: 'Kwik Star Social Ad Flight', cat: 'digital', tone: 'pos', meta: 'Digital Ad Flight · Convenience Store',
    views: 3, color: 0, colors: [0], thumb: GW + 'kwik-social-1-thumb.webp',
    media: { images: [1, 2, 3].map(n => GW + 'kwik-social-' + n + '.webp') } },
  { id: 'ldp-mens-health', title: 'Organ Donation for Men’s Health Month', cat: 'digital', tone: 'pos', meta: 'Digital Ad Flight · Non-Profit Organization · Animation',
    views: 8, video: true, color: 3, colors: [3, 5], thumb: GW + 'ldp-1-thumb.webp', preview: GW + 'ldp-1-preview',
    media: { ar: 336 / 280, ars: [336 / 280, 300 / 250, 300 / 600, 160 / 600, 728 / 90, 320 / 50, 1, 1080 / 1920], ws: [336, 300, 300, 160, 728, 320, 1200, 1080],
      videos: [1, 2, 3, 4, 5, 6, 7, 8].map(n => GW + 'ldp-' + n) } },
  { id: 'ldp-womens-health', title: 'Organ Donation for Women’s Health Month', cat: 'digital', tone: 'pos', meta: 'Digital Ad Flight · Non-Profit Organization · Animation',
    views: 6, video: true, color: 3, colors: [3, 7], thumb: GW + 'ldp-w-1-thumb.webp', preview: GW + 'ldp-w-1-preview',
    media: { ar: 336 / 280, ars: [336 / 280, 300 / 250, 300 / 600, 160 / 600, 728 / 90, 320 / 50], ws: [336, 300, 300, 160, 728, 320],
      videos: [1, 2, 3, 4, 5, 6].map(n => GW + 'ldp-w-' + n) } },
  { id: 'nv-gov-graphics', title: 'Seasonal Graphics for Nevada Governor’s Office', cat: 'digital', tone: 'pos', meta: 'Social Graphics · Political · Gubernatorial',
    views: 8, color: 5, colors: [5, 2], thumb: GW + 'nv-gov-1-thumb.webp',
    media: { images: [1, 2, 3, 4, 5, 6, 7, 8].map(n => GW + 'nv-gov-' + n + '.webp') } },
  { id: 'ms-email', title: 'Email Campaign for Majority Strategies', cat: 'digital', tone: 'pos', meta: 'Email · Agency · Blog Post Promotion',
    views: 1, color: 5, colors: [5, 7], thumb: GW + 'ms-email-thumb.webp', preview: GW + 'ms-email-preview',
    media: { ar: 600 / 350, email: { header: GW + 'ms-email-head', body: GW + 'ms-email-body.webp' } } },
  { id: 'ms-social', title: 'Social Graphic for Majority Strategies', cat: 'digital', tone: 'pos', meta: 'Social Ad · Agency · Rebrand Announcement',
    views: 1, video: true, color: 5, colors: [5, 2], thumb: GW + 'ms-social-thumb.webp', preview: GW + 'ms-social-preview',
    media: { ar: 1080 / 1920, video: GW + 'ms-social' } },
  { id: 'ia-carousel', title: 'Carousel Ad Against Illegal Immigration', cat: 'digital', tone: 'neg', meta: 'Social Ad · Political',
    views: 4, color: 0, colors: [0, 7], thumb: GW + 'ia-carousel-thumb.webp', strip: GW + 'ia-carousel-strip.webp',
    media: { carousel: GW + 'ia-carousel.webp' } },
  { id: 'ia-carousel-2', title: 'Carousel Ad Against Illegal Immigration', cat: 'digital', tone: 'neg', meta: 'Social Ad · Political',
    views: 5, color: 3, colors: [3], thumb: GW + 'ia-carousel-2-thumb.webp', strip: GW + 'ia-carousel-2-strip.webp',
    media: { carousel: GW + 'ia-carousel-2.webp' } },
  { id: 'mi-carousel', title: 'Tough-on-Crime Carousel Ad', cat: 'digital', tone: 'neg', meta: 'Social Ad · Political',
    views: 4, video: true, color: 1, colors: [1, 7], thumb: GW + 'mi-carousel-thumb.webp', preview: GW + 'mi-carousel-preview',
    media: { ar: 1, once: true, videos: [1, 2, 3, 4].map(n => GW + 'mi-carousel-' + n) } },   // once: each card plays through and stops, so the cards line up
  { id: 'stma-enrollment', title: 'Catholic School Enrollment', cat: 'digital', tone: 'pos', meta: 'Social Ad · Education · Animation',
    views: 2, color: 2, colors: [2, 0], thumb: GW + 'stma-1-thumb.webp',   // no play badge (Morgan's call)
    media: { ar: 1200 / 628, images: [GW + 'stma-1.webp', null], videos: [null, GW + 'stma-2'] } },   // view 1 a still, view 2 animated
  { id: 'veo-scooters', title: 'Scooter Rental Ads', cat: 'digital', tone: 'pos', meta: 'Social Ads · Transportation · Animation',
    views: 2, video: true, color: 3, colors: [3], thumb: GW + 'veo-1-thumb.webp', preview: GW + 'veo-1-preview',
    media: { ar: 1200 / 628, videos: [GW + 'veo-1', GW + 'veo-2'] } },
  { id: 'viizr-ads', title: 'Construction Software Rollout', cat: 'digital', tone: 'pos', meta: 'Digital Ads · Software Rollout · Animation',
    views: 6, video: true, color: 5, colors: [5], thumb: GW + 'viizr-2-thumb.webp', preview: GW + 'viizr-2-preview',   // the card shows the GL electrician
    media: { ar: 336 / 280, ars: [300 / 600, 336 / 280, 300 / 600, 336 / 280, 300 / 600, 336 / 280], ws: [300, 336, 300, 336, 300, 336],
      videos: [1, 2, 3, 4, 5, 6].map(n => GW + 'viizr-' + n) } },   // GH2, GL2, GH1, GL1, GH3, GL3
  { id: 'kemp-cover', title: 'Governor’s Facebook Cover Video', cat: 'digital', tone: 'pos', meta: 'Social Cover · Gubernatorial · Animation',
    views: 1, video: true, color: 3, colors: [3, 0], thumb: GW + 'kemp-cover-thumb.webp', preview: GW + 'kemp-cover-preview',
    media: { ar: 554 / 210, ws: [554], video: GW + 'kemp-cover' } },
  { id: 'nv-audio', title: 'Governor Interview Clips', cat: 'digital', tone: 'pos', meta: 'Social Ads · Gubernatorial · Animation',
    views: 4, video: true, color: 0, colors: [0, 5], thumb: GW + 'nv-audio-thumb.webp', preview: GW + 'nv-audio-preview',   // the card loops a short silent bit
    media: { ar: 16 / 9, once: true, sound: true, videos: [1, 2, 3, 4].map(n => GW + 'nv-audio-' + n) } },   // sound: no muted autoplay, press play to hear it
  { id: 'mh-icymi', title: 'Employment Agency Ad', cat: 'digital', tone: 'pos', meta: 'Social Ad · Blog Post Promotion · Animation',
    views: 1, video: true, color: 3, colors: [3, 5], thumb: GW + 'mh-icymi-thumb.webp', preview: GW + 'mh-icymi-preview',
    media: { ar: 16 / 9, once: true, sound: true, video: GW + 'mh-icymi' } },
  { id: 'ms-gotv', title: 'Get Out The Vote Ad', cat: 'digital', tone: 'pos', meta: 'Social Ad · Get Out The Vote · Animation',
    views: 2, video: true, color: 7, colors: [7, 2], thumb: GW + 'ms-gotv-1-thumb.webp', preview: GW + 'ms-gotv-1-preview',
    media: { ar: 1, ars: [1, 1080 / 1920], videos: [GW + 'ms-gotv-1', GW + 'ms-gotv-2'] } },
  { id: 'occ-dewine', title: '15 Second Governor Video', cat: 'digital', tone: 'pos', meta: 'Video Ad · Gubernatorial · Animation',
    views: 1, video: true, color: 5, colors: [5], thumb: GW + 'occ-dewine-thumb.webp', preview: GW + 'occ-dewine-preview',
    media: { ar: 16 / 9, once: true, sound: true, video: GW + 'occ-dewine' } },
  { id: 'reynolds-ban', title: 'Stop The Ban Video', cat: 'digital', tone: 'pos', meta: 'Video Ad · Issue Advocacy · Animation',
    views: 1, video: true, color: 5, colors: [5, 2], thumb: GW + 'reynolds-ban-thumb.webp', preview: GW + 'reynolds-ban-preview',
    media: { ar: 16 / 9, video: GW + 'reynolds-ban' } },
  { id: 'timken-steel', title: '15 Second American Steel Video', cat: 'digital', tone: 'pos', meta: 'Video Ad · Manufacturing · Animation',
    views: 1, video: true, color: 1, colors: [1], thumb: GW + 'timken-steel-thumb.webp', preview: GW + 'timken-steel-preview',   // the card loops the "A Nation Built With Steel" shot
    media: { ar: 1080 / 608, once: true, sound: true, video: GW + 'timken-steel' } },
  { id: 'allpro-brand', title: 'Brand Design for Equipment Rental Company', cat: 'brand', tone: 'pos', meta: 'Logo Design · Collateral Design · 3 Page Website',
    views: 2, color: 1, colors: [1, 5], thumb: GW + 'allpro-logo-thumb.webp', cycle: [GW + 'allpro-logo-thumb.webp', GW + 'allpro-mockup-thumb.webp'], phase: 1,
    media: { images: [GW + 'allpro-logo.webp', GW + 'allpro-mockup.webp'] } },
  { id: 'sunnyside-brand', title: 'Brand Design for Local Apiary', cat: 'brand', tone: 'pos', meta: 'Logo Design · Collateral Design',
    views: 2, color: 2, colors: [2, 5], thumb: GW + 'sunnyside-logo-thumb.webp', cycle: [GW + 'sunnyside-logo-thumb.webp', GW + 'sunnyside-mockup-thumb.webp'], phase: 2,
    media: { images: [GW + 'sunnyside-logo.webp', GW + 'sunnyside-mockup.webp'] } },
  // three cards of assorted political logos: add the next number to one of the POL_LOGOS groups and drop in pol-logo-N.webp + pol-logo-N-thumb.webp
  ...POL_LOGOS.map(([title, set], k) => ({ id: 'pol-logos' + (k ? '-' + (k + 1) : ''), title, cat: 'brand', tone: 'pos', meta: 'Logo Design · Political',
    views: set.length, color: 0, colors: [0, 5], phase: k, thumb: GW + 'pol-logo-' + set[0] + '-thumb.webp', cycle: set.map(n => GW + 'pol-logo-' + n + '-thumb.webp'),
    media: { images: set.map(n => GW + 'pol-logo-' + n + '.webp') } })),
  { id: 'ftucson-brand', title: 'Brand Design for Organization', cat: 'brand', tone: 'pos', meta: 'Logo Design · Collateral Design',
    views: 2, color: 1, colors: [1, 5, 2], thumb: GW + 'ftucson-logo-thumb.webp', cycle: [GW + 'ftucson-logo-thumb.webp', GW + 'ftucson-mockup-thumb.webp'], phase: 0,   // view 2 is the tote bag mockup
    media: { images: [GW + 'ftucson-logo.webp', GW + 'ftucson-tote.webp'] } },
  { id: 'fro-brand', title: 'Brand and Web Design for AI Infrastructure', cat: 'brand', tone: 'pos', meta: 'Logo Design · 6 Page Website · Manufacturing',
    views: 2, color: 6, colors: [6, 5], thumb: GW + 'fro-logo-thumb.webp',
    media: { images: [GW + 'fro-logo.webp', GW + 'fro-mockup.webp'] } },
  { id: 'ra-brand', title: 'Brand Design for Reshoring Organization', cat: 'brand', tone: 'pos', meta: 'Logo Design · Manufacturing',
    views: 2, color: 0, colors: [0, 5], thumb: GW + 'ra-logo-thumb.webp', cycle: [GW + 'ra-logo-thumb.webp', GW + 'ra-mockup-thumb.webp'], phase: 1,
    media: { images: [GW + 'ra-logo.webp', GW + 'ra-mockup.webp'] } },
  { id: 'mbc-brand', title: 'Logo Design and Brand Guidelines for NYC Plan', cat: 'brand', tone: 'pos', meta: 'Logo Design · Brand Guide Booklet',
    views: 9, color: 5, colors: [5, 7], thumb: GW + 'mbc-logo-thumb.webp',   // the lightbox reads like the booklet: cover, 7 spreads, back cover
    media: { book: true, ar: 2400 / 928, images: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => GW + 'mbc-' + n + '.webp') } },
  { id: 'prine-poster', title: 'John Prine Music Poster', cat: 'other', tone: 'pos', meta: 'Illustration · Poster Design · AIGA Poster Show',
    views: 1, color: 1, colors: [1, 5], thumb: GW + 'prine-poster-thumb.webp', media: { images: [GW + 'prine-poster.webp'] } },
  { id: 'zappa-poster', title: 'Frank Zappa Music Poster', cat: 'other', tone: 'pos', meta: 'Illustration · Poster Design · AIGA Poster Show',
    views: 1, color: 3, colors: [3], thumb: GW + 'zappa-poster-thumb.webp', media: { images: [GW + 'zappa-poster.webp'] } },
  { id: 'isbell-poster', title: 'Jason Isbell Music Poster', cat: 'other', tone: 'pos', meta: 'Illustration · Poster Design · AIGA Poster Show',
    views: 1, color: 6, colors: [6, 5], thumb: GW + 'isbell-poster-thumb.webp', media: { images: [GW + 'isbell-poster.webp'] } },
  { id: 'perot-brand', title: 'Rebranding for Science Museum', cat: 'brand', tone: 'pos', meta: 'Design Challenge · Logo Design · Web Design · Collateral Design',
    views: 2, color: 3, colors: [3, 5], thumb: GW + 'perot-logo-thumb.webp',
    media: { images: [GW + 'perot-logo.webp', GW + 'perot-mockup.webp'] } },
  { id: 'sevenkeys-brand', title: 'Rebranding for Destination Hotel', cat: 'brand', tone: 'pos', meta: 'Design Challenge · Logo Design · Collateral Design',
    views: 2, color: 3, colors: [3, 2], thumb: GW + 'sevenkeys-logo-thumb.webp',
    media: { images: [GW + 'sevenkeys-logo.webp', GW + 'sevenkeys-mockup.webp'] } },
  { id: 'vc-brand', title: 'Logo Design and Branding for Concierge Service', cat: 'brand', tone: 'pos', meta: 'Logo Design · Collateral Design · Hospitality',
    views: 2, color: 7, colors: [7], thumb: GW + 'vc-logo-thumb.webp', cycle: [GW + 'vc-logo-thumb.webp', GW + 'vc-mockup-thumb.webp'], phase: 2,
    media: { images: [GW + 'vc-logo.webp', GW + 'vc-mockup.webp'] } },
  { id: 'sandbar-brand', title: 'Logo Design and Branding for Vacation Rental', cat: 'brand', tone: 'pos', meta: 'Logo Design · Collateral Design · Hospitality',
    views: 2, color: 7, colors: [7], thumb: GW + 'sandbar-logo-thumb.webp', cycle: [GW + 'sandbar-logo-thumb.webp', GW + 'sandbar-mockup-thumb.webp'], phase: 0,
    media: { images: [GW + 'sandbar-logo.webp', GW + 'sandbar-mockup.webp'] } },
  { id: 'teddy-mailer', title: 'Teddy Attack Mailer', cat: 'print', tone: 'neg', meta: '5.5x11 Mailer · Political Mail',
    views: 2, color: 2, colors: [2, 7], thumb: GW + 'teddy-thumb.webp',   // the card shows the front (page 1 of the file)
    media: { images: [GW + 'teddy-front.webp', GW + 'teddy-back.webp'] } },
  { id: 'clown-mailer', title: 'Clown Attack Mailer', cat: 'print', tone: 'neg', meta: '8.5x11 Mailer · Political Mail',
    views: 2, color: 6, colors: [6, 3], thumb: GW + 'clown-thumb.webp',   // the card shows the front (page 2 of the file)
    media: { images: [GW + 'clown-front.webp', GW + 'clown-back.webp'] } },
  // a six-panel barrel fold: the cover opens, then the four die-cut money sacks unroll one at a time, then it turns over to the mail panel
  { id: 'bags-mailer', title: 'Moneybags Attack Mailer', cat: 'print', tone: 'neg', meta: '6 Panel Barrelfold · Die Cut · Political Mail',
    views: 7, color: 7, colors: [7, 3], thumb: GW + 'bags-thumb.webp',   // the card shows the cover
    media: { pf: { size: 2070, ar: 2070 / 504, panels: [360.6, 364.4, 345, 345, 338, 317], base: 1, backRotate: 90, backInset: 5,
      flaps: [{ id: 'cover', panels: [0], hinge: 'right', z: 7 }, { id: 's3', panels: [2], hinge: 'left', z: 4 }, { id: 's4', panels: [3], hinge: 'left', z: 3, parent: 's3' },
        { id: 's5', panels: [4], hinge: 'left', z: 2, parent: 's4' }, { id: 's6', panels: [5], hinge: 'left', z: 1, parent: 's5' }],
      views: [{ shut: ['cover', 's3', 's4', 's5', 's6'], span: [360.6, 725], clip: [361.5, 719.5] }, { shut: ['s3', 's4', 's5', 's6'], span: [0, 725] }, { shut: ['s4', 's5', 's6'], span: [0, 1070] },
        { shut: ['s5', 's6'], span: [0, 1415] }, { shut: ['s6'], span: [0, 1753] }, { shut: [], span: [0, 2070] }],
      inside: GW + 'bags-inside.webp', outside: GW + 'bags-outside.webp' } } },
  // a trifold whose two die-cut short folds close like tent flaps over the middle panel; zooms to fit
  { id: 'tent-mailer', title: 'Circus Tent Attack Mailer', cat: 'print', tone: 'neg', meta: 'Trifold Shortfold Mailer · Die Cut · Political Mail',
    views: 4, color: 7, colors: [7, 3], thumb: GW + 'tent-thumb.webp',   // the closed tent flaps
    media: { fold: { views: 4, axis: 'y', zoom: true, ar: 1224 / 756, panels: [414.3, 414, 395.7], backRotate: 90, inside: GW + 'tent-inside.webp', outside: GW + 'tent-outside.webp' } } },
  // a singlefold with a short, die-cut cover: the piggy bank pokes past its edge; zooms to fit
  { id: 'piggy-mailer', title: 'Empty Piggybank Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold Shortfold Mailer · Die Cut · Political Mail',
    views: 3, color: 5, colors: [5, 3], thumb: GW + 'piggy-thumb.webp',   // the closed short cover over the panel beneath
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 792 / 1224, panels: [612, 612, 0], inside: GW + 'piggy-inside.webp', outside: GW + 'piggy-outside.webp' } } },
  // five panels side by side: the die-cut cover opens, then a double parallel fold opens in two steps, then it turns over to the mail panel
  { id: 'apple-mailer', title: 'Rotten Apple Attack Mailer', cat: 'print', tone: 'neg', meta: '5 Panel Double Parallel Fold Mailer · Die Cut · Political Mail',
    views: 5, color: 7, colors: [7, 3], thumb: GW + 'apple-thumb.webp',   // the card shows the closed cover
    media: { pf: { size: 1998, ar: 1998 / 612, panels: [396.1, 396.1, 396.3, 404.9, 404.6], base: 3, backRotate: 270,
      // the third panel folds over the mail panel carrying the second (folded onto it); the first stays flat on the mail panel
      flaps: [{ id: 'cover', panels: [4], hinge: 'left', z: 4 }, { id: 'third', panels: [2], hinge: 'right', z: 3 },
        { id: 'first', panels: [0], hinge: 'right', z: -1, deg: -180, parent: 'second', with: 'third' }, { id: 'second', panels: [1], hinge: 'right', z: 1, parent: 'third' }],
      views: [{ shut: ['cover', 'third', 'second', 'first'], span: [1188.5, 1593.4] }, { shut: ['third', 'second', 'first'], span: [1188.5, 1998] }, { shut: ['second'], span: [792.2, 1998] }, { shut: [], span: [0, 1998] }],
      inside: GW + 'apple-inside.webp', outside: GW + 'apple-outside.webp' } } },
  // a five-panel barrel fold: the cover opens, then the panels inside unroll one at a time, then it turns over to the mail panel
  { id: 'coins-mailer', title: 'Falling Coins Attack Mailer', cat: 'print', tone: 'neg', meta: '5 Panel Barrelfold Mailer · Political Mail',
    views: 6, color: 2, colors: [2, 3], thumb: GW + 'coins-thumb.webp',   // the card shows the cover
    media: { roll: { ar: 504 / 1746, panels: [360.3, 360.1, 351.1, 341.3, 333.2], inside: GW + 'coins-inside.webp', outside: GW + 'coins-outside.webp' } } },
  // a singlefold that opens sideways, its cover die cut round the balloon; zooms to fit
  { id: 'balloon-mailer', title: 'Balloon Die Cut Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold Mailer · Die Cut · Political Mail',
    views: 3, color: 2, colors: [2, 5], thumb: GW + 'balloon-thumb.webp',   // the closed cover, the inside showing past the balloon's edge
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, axis: 'y', ar: 1224 / 792, panels: [612, 612, 0], inside: GW + 'balloon-inside.webp', outside: GW + 'balloon-outside.webp' } } },
  // plain singlefolds: the cover opens to the spread, then it turns over to the mail panel
  { id: 'climber-mailer', title: 'Climber Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold · Political Mail',
    views: 3, color: 5, colors: [5, 3], thumb: GW + 'climber-thumb.webp',
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 396 / 1512, panels: [756, 756, 0], backRotate: 180, inside: GW + 'climber-inside.webp', outside: GW + 'climber-outside.webp' } } },
  { id: 'cards-mailer', title: 'Cards Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold · Political Mail',
    views: 3, color: 5, colors: [5, 0], thumb: GW + 'cards-thumb.webp',
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, axis: 'y', ar: 792 / 756, panels: [396, 396, 0], backRotate: 90, inside: GW + 'cards-inside.webp', outside: GW + 'cards-outside.webp' } } },
  { id: 'packing-mailer', title: 'Packing Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold · Political Mail',
    views: 3, color: 2, colors: [2, 7], thumb: GW + 'packing-thumb.webp',
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 792 / 1224, panels: [612, 612, 0], backRotate: 180, inside: GW + 'packing-inside.webp', outside: GW + 'packing-outside.webp' } } },
  // a tall singlefold with a die-cut $ in the cover; zooms to fit, and the mail panel turns upright on the back
  { id: 'taxes-mailer', title: 'More Taxes Die Cut Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold Mailer · Die Cut · Political Mail',
    views: 3, color: 0, colors: [0, 7], thumb: GW + 'taxes-thumb.webp',   // the closed cover, the money showing through the $
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 396 / 1512, panels: [756, 756, 0], backRotate: 270, inside: GW + 'taxes-inside.webp', outside: GW + 'taxes-outside.webp' } } },
  // a singlefold whose cover (the suitcase lid) is die cut; it zooms to fit, like the boot mailer
  { id: 'suitcase-mailer', title: 'Suitcase Die Cut Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold Mailer · Die Cut · Political Mail',
    views: 3, color: 1, colors: [1, 2], thumb: GW + 'suitcase-thumb.webp',   // the closed lid over the money
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 792 / 1224, panels: [612, 612, 0], inside: GW + 'suitcase-inside.webp', outside: GW + 'suitcase-outside.webp' } } },
  // a singlefold mailer (one fold across the middle): too tall to show open at the lightbox's height, so it scrolls opened
  { id: 'explosive-mailer', title: 'Explosive Attack Mailer', cat: 'print', tone: 'neg', meta: 'Singlefold Mailer · Political Mail',
    views: 3, color: 2, colors: [2, 5], thumb: GW + 'explosive-thumb.webp',   // the card shows the cover
    media: { fold: { views: 3, seq: [0, 2, 3], scroll: true, ar: 396 / 1512, panels: [756, 756, 0], backRotate: 270, inside: GW + 'explosive-inside.webp', outside: GW + 'explosive-outside.webp' } } },
  { id: 'bowling-mailer', title: 'Bowling Attack Mailer', cat: 'print', tone: 'neg', meta: '3 Panel Mailer · Die Cut · Political Mail',
    views: 4, color: 6, colors: [6, 5], thumb: GW + 'bowling-thumb.webp',   // the closed cover, the endorsement badge's donkey through the die cut
    media: { fold: { views: 4, axis: 'y', ar: 1224 / 756, panels: [813, 810, 777], inside: GW + 'bowling-inside.webp', outside: GW + 'bowling-outside.webp' } } },
  // a singlefold whose cover is burnt through to the aces inside; zooms to fit
  { id: 'aces-mailer', title: "Smokin' Aces Die Cut Mailer", cat: 'print', tone: 'pos', meta: 'Singlefold Mailer · Die Cut · Political Mail',
    views: 3, color: 7, colors: [7, 1], thumb: GW + 'aces-thumb.webp',   // the closed cover, the aces showing through the burn
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 756 / 792, panels: [396, 396, 0], inside: GW + 'aces-inside.webp', outside: GW + 'aces-outside.webp' } } },
  // a long three-panel mailer whose cover is die cut to the boot's outline; the view zooms to whatever part of the sheet shows
  { id: 'boot-mailer', title: 'Boot Die Cut Mailer', cat: 'print', tone: 'pos', meta: '3 Panel Mailer · Die Cut · Political Mail',
    views: 4, color: 3, colors: [3, 1], thumb: GW + 'boot-thumb.webp',   // the closed cover, the forest showing past the boot's cut edge
    media: { fold: { views: 4, axis: 'y', zoom: true, ar: 2367.36 / 612, panels: [1202, 1204, 1194], inside: GW + 'boot-inside.webp', outside: GW + 'boot-outside.webp' } } },
  // same fold as the Herrell mailer, but the die cut (a holster) is in the inner flap, so the gun on the middle panel sits in it
  { id: 'holster-mailer', title: 'Holster Die Cut Mailer', cat: 'print', tone: 'pos', meta: '3 Panel Mailer · Die Cut · Political Mail',
    views: 4, color: 5, colors: [5, 7], thumb: GW + 'holster-thumb.webp',   // the card shows the cover
    media: { fold: { views: 4, axis: 'y', ar: 1224 / 756, panels: [813, 810, 777], backRotate: 90, inside: GW + 'holster-inside.webp', outside: GW + 'holster-outside.webp' } } },
  // a three-panel mailer with folds running down the sheet and a die-cut New Mexico in the cover (the transparent hole in both page images)
  { id: 'herrell-mailer', title: 'Herrell Intro Mailer', cat: 'print', tone: 'pos', meta: '3 Panel Mailer · Die Cut · Political Mail',
    views: 4, color: 2, colors: [2, 5], thumb: GW + 'herrell-thumb.webp',   // the card shows the closed cover, the OPEN sign through the die cut
    media: { fold: { views: 4, axis: 'y', ar: 1224 / 756, panels: [813, 810, 777], backRotate: 90, inside: GW + 'herrell-inside.webp', outside: GW + 'herrell-outside.webp' } } },
  // a three-panel invitation that folds open in the lightbox (closed, cover opened, flat, folded back up and turned over)
  { id: 'caldera-invite', title: 'Caldera Club Invitation', cat: 'print', tone: 'pos', meta: '3 Panel Invitation · Logo Design and Branding',
    views: 4, color: 1, colors: [1], thumb: GW + 'caldera-thumb.webp',   // the card shows the cover panel
    media: { fold: { views: 4, ar: 756 / 1224, panels: [657, 658, 628], inside: GW + 'caldera-inside.webp', outside: GW + 'caldera-outside.webp' } } },
  // from the Sam's Club case study: a singlefold that opens to the spread, then turns over to the mail panel
  { id: 'hh-mailer', title: 'Host A Party Mailer', cat: 'print', tone: 'pos', meta: 'Singlefold Mailer · Retail Membership · Sam’s Club', cs: 'sams-club',
    views: 3, color: 5, colors: [5], thumb: GW + 'hh-mailer-thumb.webp',   // the card shows the cover
    media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 612 / 792, panels: [396, 396, 0], inside: 'img/work/sams/mailer-hh-inside.webp', outside: 'img/work/sams/mailer-hh-outside.webp' } } },
  { id: 'arc-ad', title: 'ARC Magazine Ad', cat: 'print', tone: 'pos', meta: 'Full Page Magazine Ad · Non-Profit Organization',
    views: 1, color: 5, colors: [5, 1, 2], thumb: GW + 'arc-ad-thumb.webp', media: { images: [GW + 'arc-ad.webp'] } },
  { id: 'kemp-booklet', title: 'Booklet for Governor’s Inauguration', cat: 'print', tone: 'pos', meta: 'Print Design · Booklet · Gubernatorial',
    views: 15, color: 0, colors: [0, 2], thumb: GW + 'kemp-thumb.webp',   // cover, 13 spreads, back cover, turned like a booklet
    media: { book: true, ar: 2400 / 1553, images: Array.from({ length: 15 }, (_, i) => GW + 'kemp-' + (i + 1) + '.webp') } },
  { id: 'clist-booklet', title: 'Client List Digital Booklet', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Large File Organization · Paragraph and Character Styles',
    views: 48, color: 5, colors: [5, 2], thumb: GW + 'clist-thumb.webp',   // cover, 46 spreads (the last one with a blank right page), back cover
    media: { book: true, ar: 2400 / 1553, images: Array.from({ length: 48 }, (_, i) => GW + 'clist-' + (i + 1) + '.webp') } },
  { id: 'cstudy-booklet', title: 'Case Study Digital Booklet', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Case Study',
    views: 5, color: 5, colors: [5, 2], thumb: GW + 'cstudy-thumb.webp',   // cover, 3 spreads, back cover
    media: { book: true, ar: 2400 / 1553, images: Array.from({ length: 5 }, (_, i) => GW + 'cstudy-' + (i + 1) + '.webp') } },
  { id: 'inaugural-set', title: 'Governor’s Inauguration', cat: 'print', tone: 'pos', meta: 'Program · Credentials · Commemorative Coin',
    views: 1, color: 5, colors: [7, 5], thumb: GW + 'inaugural-mockup-thumb.webp',
    media: { images: [GW + 'inaugural-mockup.webp'] } },
  { id: 'pac-deck', title: 'Jewish PAC Proposal Deck', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Proposal · Presentation Deck',
    views: 7, color: 5, colors: [5, 7], thumb: GW + 'pacdeck-thumb.webp',
    media: { images: Array.from({ length: 7 }, (_, i) => GW + 'pacdeck-' + (i + 1) + '.webp') } },
  { id: 'mason-deck', title: 'Governor’s Campaign Proposal Deck', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Proposal · Presentation Deck',
    views: 16, color: 5, colors: [5, 2], thumb: GW + 'masondeck-thumb.webp',   // pricing on slide 14 is blurred
    media: { images: Array.from({ length: 16 }, (_, i) => GW + 'masondeck-' + (i + 1) + '.webp') } },
  { id: 'dsvc-booklet', title: 'Digital Services Digital Booklet', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Service Showcase · Rebranding Rollout',
    views: 5, color: 5, colors: [5, 2], thumb: GW + 'dsvc-thumb.webp',   // cover, 3 spreads, back cover
    media: { book: true, ar: 2400 / 1553, images: Array.from({ length: 5 }, (_, i) => GW + 'dsvc-' + (i + 1) + '.webp') } },
  { id: 'beauty-deck', title: 'Beauty Brand Proposal Deck', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Proposal · Presentation Deck',
    views: 16, color: 5, colors: [5, 0], thumb: GW + 'beautydeck-thumb.webp',   // card shows slide 2; client sales figures (5) and budgets (12-15) are blurred
    media: { images: Array.from({ length: 16 }, (_, i) => GW + 'beautydeck-' + (i + 1) + '.webp') } },
  { id: 'nil-deck', title: 'NIL Advocacy Proposal Deck', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Proposal · Presentation Deck · College Sports',
    views: 13, color: 7, colors: [7, 0], thumb: GW + 'nildeck-thumb.webp',
    media: { images: Array.from({ length: 13 }, (_, i) => GW + 'nildeck-' + (i + 1) + '.webp') } },
  { id: 'cato-booklet', title: 'Proposal Digital Booklet', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Campaign Proposal · Digital Booklet',
    views: 10, color: 5, colors: [5], thumb: GW + 'cato-thumb.webp',   // single pages; costs on the landscape budget pages (6-8) are blurred
    media: { images: Array.from({ length: 10 }, (_, i) => GW + 'cato-' + (i + 1) + '.webp') } },
  { id: 'fifth-booklet', title: 'Case Study Digital Booklet', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Case Study',
    views: 5, color: 5, colors: [5, 2], thumb: GW + 'fifth-thumb.webp',   // single pages
    media: { images: Array.from({ length: 5 }, (_, i) => GW + 'fifth-' + (i + 1) + '.webp') } },
  { id: 'museum-deck', title: 'Museum Sales Training Deck', cat: 'other', tone: 'pos', meta: 'Agency Internal Deck · Sales Training · Museums',
    views: 6, color: 5, colors: [5], thumb: GW + 'museumdeck-thumb.webp',   // revenue figures (3) and package prices (6) are blurred
    media: { images: Array.from({ length: 6 }, (_, i) => GW + 'museumdeck-' + (i + 1) + '.webp') } },
  { id: 'retail-deck', title: 'Case Study Deck', cat: 'other', tone: 'pos', meta: 'Agency Marketing · Case Study · Retail',
    views: 16, color: 5, colors: [5, 2], thumb: GW + 'retaildeck-thumb.webp',
    media: { images: Array.from({ length: 16 }, (_, i) => GW + 'retaildeck-' + (i + 1) + '.webp') } },
  // a mock travel agency attack site: full home pages from the live site, with the hero slider looping on top of each
  // (all 11 slides; on mobile the hero is restyled to Morgan's plan so Aaron Ford shows above the fold, and the big headings are set smaller)
  { id: 'ford-travel', title: 'Mock Travel Attack Landing Page', cat: 'web', tone: 'neg', meta: 'Landing Page · Political Attack',
    color: 6, colors: [6, 2], thumb: GW + 'ford-thumb.webp', preview: GW + 'ford-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/ford-desktop.webp', mobile: 'img/sites/ford-mobile.webp' },
    anim: { desktop: { src: 'img/sites/ford-hero-desktop', x: 0, y: 0, w: 1, ar: 1440 / 862 },
      mobile: { src: 'img/sites/ford-hero-mobile', x: 0, y: 0, w: 1, ar: 584 / 1070 } } },
  // an attack landing page: the storm video loops fixed behind the page while the content scrolls over it (card and lightbox)
  { id: 'stormy-lp', title: 'Stormy Attack Landing Page', cat: 'web', tone: 'neg', meta: 'Landing Page · Attack',
    color: 7, colors: [7, 5], thumb: GW + 'storm-thumb.webp', preview: GW + 'storm-preview', media: { ar: 800 / 667 },
    shots: { desktop: 'img/sites/storm-desktop.webp', mobile: 'img/sites/storm-mobile.webp' },
    bgvid: { desktop: 'img/sites/storm-bg-desktop', mobile: 'img/sites/storm-bg-mobile' } },
  // a PAC landing page: the hero's Great Lakes map loops (Morgan's GIF, rendered under the hero type and logo cards)
  { id: 'building-michigan', title: 'Building Michigan Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Political Action Committee',
    color: 5, colors: [7, 5], thumb: GW + 'bmp-posd-thumb.webp', preview: GW + 'bmp-posd-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/bmp-posd.webp', mobile: 'img/sites/bmp-posm.webp' },
    anim: { desktop: { src: 'img/sites/bmp-posd-hero', x: 0, y: 0, w: 1, ar: 1440 / 690 },
      mobile: { src: 'img/sites/bmp-posm-hero', x: 0, y: 0, w: 1, ar: 402 / 690 } } },
  // its attack twin: the hero video loops behind the headline
  { id: 'abdul-lp', title: 'Extreme Abdul Landing Page', cat: 'web', tone: 'neg', meta: 'Landing Page · Attack',
    color: 7, colors: [7, 5], thumb: GW + 'bmp-negd-thumb.webp', preview: GW + 'bmp-negd-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/bmp-negd.webp', mobile: 'img/sites/bmp-negm.webp' },
    anim: { desktop: { src: 'img/sites/bmp-negd-hero', x: 0, y: 0, w: 1, ar: 1440 / 690 },
      mobile: { src: 'img/sites/bmp-negm-hero', x: 0, y: 0, w: 1, ar: 402 / 584 } } },
  // a sheriff's re-election site: home page from Morgan's PDF, the card shows the top 1200px like the other sites
  { id: 'sheriff-site', title: 'Sheriff Website', cat: 'web', tone: 'pos', meta: '3 Page Website · Law Enforcement',
    color: 2, colors: [2, 5], thumb: GW + 'sheriff-thumb.webp',
    shots: { desktop: 'img/sites/sheriff-desktop.webp', mobile: 'img/sites/sheriff-mobile.webp' } },
  // an attack page against prediction-market gambling: the foam hands pump in the hero and call to action, and the ZERO list
  // plays in (text, strike, hand, row by row) when it scrolls into view. Hands, phones and rows are layers over the page.
  { id: 'losing-play', title: 'Losing Play Landing Page', cat: 'web', tone: 'neg', meta: '2 Page Website · Attack · Sports Betting',
    color: 3, colors: [3, 5], thumb: GW + 'losing-thumb.webp', preview: GW + 'losing-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/losing-desktop.webp', mobile: 'img/sites/losing-mobile.webp' },
    layers: { desktop: [
      { src: 'img/sites/losing-hand-d-big.webp', x: 2.083, y: 2.029, w: 35.294, fx: 'pump' },
      { src: 'img/sites/losing-phone-d-0.webp', x: 30.903, y: 0.964, w: 26.25, fx: 'still' },
      { src: 'img/sites/losing-hand-d-big.webp', x: 2.083, y: 81.562, w: 35.294, fx: 'pump' },
      { src: 'img/sites/losing-phone-d-1.webp', x: 23.056, y: 84.437, w: 53.958, fx: 'still' },
      { src: 'img/sites/losing-zero-d-row0.webp', x: 53.264, y: 31.372, w: 31.597, fx: 'fade', seq: 0 },
      { src: 'img/sites/losing-zero-d-line0.webp', x: 61.458, y: 31.513, w: 15.556, fx: 'wipe', seq: 1 },
      { src: 'img/sites/losing-hand-d-small.webp', x: 12.639, y: 31.232, w: 16.597, fx: 'drop', seq: 2 },
      { src: 'img/sites/losing-zero-d-row1.webp', x: 58.819, y: 34.606, w: 20.556, fx: 'fade', seq: 3 },
      { src: 'img/sites/losing-zero-d-line1.webp', x: 61.458, y: 34.747, w: 15.556, fx: 'wipe', seq: 4 },
      { src: 'img/sites/losing-hand-d-small.webp', x: 32.569, y: 31.232, w: 16.597, fx: 'drop', seq: 5 },
      { src: 'img/sites/losing-zero-d-row2.webp', x: 56.042, y: 37.84, w: 26.042, fx: 'fade', seq: 6 },
      { src: 'img/sites/losing-zero-d-line2.webp', x: 61.458, y: 37.98, w: 15.556, fx: 'wipe', seq: 7 },
      { src: 'img/sites/losing-hand-d-big.webp', x: 21.806, y: 33.625, w: 20.417, fx: 'drop', seq: 8 }],
      mobile: [
      { src: 'img/sites/losing-hand-m-big.webp', x: -3.994, y: 2.839, w: 40.594, fx: 'pump' },
      { src: 'img/sites/losing-phone-m-0.webp', x: 28.882, y: 0.779, w: 42.173, fx: 'still' },
      { src: 'img/sites/losing-hand-m-big.webp', x: 25.089, y: 84.093, w: 40.594, fx: 'pump' },
      { src: 'img/sites/losing-phone-m-1.webp', x: 6.518, y: 88.749, w: 86.901, fx: 'still' },
      { src: 'img/sites/losing-zero-m-row0.webp', x: 63.003, y: 34.472, w: 26.965, fx: 'fade', seq: 0 },
      { src: 'img/sites/losing-zero-m-line0.webp', x: 63.898, y: 34.549, w: 25.431, fx: 'wipe', seq: 1 },
      { src: 'img/sites/losing-hand-m-small.webp', x: -3.035, y: 35.333, w: 26.725, fx: 'drop', seq: 2 },
      { src: 'img/sites/losing-zero-m-row1.webp', x: 59.681, y: 36.912, w: 33.482, fx: 'fade', seq: 3 },
      { src: 'img/sites/losing-zero-m-line1.webp', x: 63.898, y: 36.989, w: 25.431, fx: 'wipe', seq: 4 },
      { src: 'img/sites/losing-hand-m-small.webp', x: 27.955, y: 34.538, w: 24.424, fx: 'drop', seq: 5 },
      { src: 'img/sites/losing-zero-m-row2.webp', x: 55.208, y: 38.742, w: 42.3, fx: 'fade', seq: 6 },
      { src: 'img/sites/losing-zero-m-line2.webp', x: 63.898, y: 38.832, w: 25.431, fx: 'wipe', seq: 7 },
      { src: 'img/sites/losing-hand-m-big.webp', x: 13.962, y: 36.696, w: 32.875, fx: 'drop', seq: 8 }] } },
  // a PAC landing page: the pump-jack video loops behind the hero headline. Morgan only had the desktop design,
  // so the phone view is built from it (type cut word by word from the PDF so it can re-wrap)
  { id: 'liquid-gold', title: 'Liquid Gold Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Bitcoin · Tech/Finance Regulation',
    color: 1, colors: [1, 5], thumb: GW + 'liquid-thumb.webp', preview: GW + 'liquid-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/liquid-desktop.webp', mobile: 'img/sites/liquid-mobile.webp' },
    anim: { desktop: { src: 'img/sites/liquid-hero-desktop', x: 0, y: 0, w: 1, ar: 1440 / 848 },
      mobile: { src: 'img/sites/liquid-hero-mobile', x: 0, y: 0, w: 1, ar: 390 / 510 } } },
  { id: 'ct-healthcare', title: 'Connecticut Healthcare Reform Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Logo Design · Healthcare Policy',
    color: 3, colors: [3, 5], thumb: GW + 'ct-thumb.webp', preview: GW + 'ct-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/ct-desktop.webp', mobile: 'img/sites/ct-mobile.webp' },
    // headlines fade in line by line: the hero as the page opens, the call to action on scroll (solid lines together, then the gradient lines)
    layers: { desktop: [
      { src: 'img/sites/ct-d-hero0.webp', x: 18.611, y: 18.67, w: 62.731, fx: 'fade', seq: 0, g: 'hero', d: 0.2 },
      { src: 'img/sites/ct-d-hero1.webp', x: 12.037, y: 20.754, w: 76.019, fx: 'fade', seq: 1, g: 'hero', d: 0.75 },
      { src: 'img/sites/ct-d-cta0.webp', x: 20.486, y: 73.784, w: 44.167, fx: 'fade', seq: 2, g: 'cta', d: 0 },
      { src: 'img/sites/ct-d-cta1.webp', x: 20.44, y: 75.179, w: 26.991, fx: 'fade', seq: 3, g: 'cta', d: 0 },
      { src: 'img/sites/ct-d-cta2.webp', x: 47.374, y: 75.179, w: 16.898, fx: 'fade', seq: 4, g: 'cta', d: 0.8 },
      { src: 'img/sites/ct-d-cta3.webp', x: 20.44, y: 77.153, w: 39.537, fx: 'fade', seq: 5, g: 'cta', d: 0.8 }],
      mobile: [
      { src: 'img/sites/ct-m-hero0.webp', x: 7.155, y: 16.299, w: 85.685, fx: 'fade', seq: 0, g: 'hero', d: 0.2 },
      { src: 'img/sites/ct-m-hero1a.webp', x: 27.356, y: 17.712, w: 45.28, fx: 'fade', seq: 1, g: 'hero', d: 0.75 },
      { src: 'img/sites/ct-m-hero1b.webp', x: 5.974, y: 19.775, w: 88.049, fx: 'fade', seq: 2, g: 'hero', d: 0.95 },
      { src: 'img/sites/ct-m-cta0.webp', x: 7.564, y: 79.717, w: 81.486, fx: 'fade', seq: 3, g: 'cta', d: 0 },
      { src: 'img/sites/ct-m-cta1.webp', x: 7.46, y: 80.69, w: 49.792, fx: 'fade', seq: 4, g: 'cta', d: 0 },
      { src: 'img/sites/ct-m-cta2.webp', x: 57.2, y: 80.69, w: 31.282, fx: 'fade', seq: 5, g: 'cta', d: 0.8 },
      { src: 'img/sites/ct-m-cta3.webp', x: 7.46, y: 82.062, w: 72.921, fx: 'fade', seq: 6, g: 'cta', d: 0.8 }] } },
  { id: 'criss-lp', title: 'Delegate Campaign Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Political Candidate',
    color: 0, colors: [0, 5], thumb: GW + 'criss-thumb.webp',
    shots: { desktop: 'img/sites/criss-desktop.webp', mobile: 'img/sites/criss-mobile.webp' } },
  { id: 'csc-lp', title: 'Public Safety Organization Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Statewide Organization · Public Safety',
    color: 1, colors: [1, 5], thumb: GW + 'csc-thumb.webp',
    shots: { desktop: 'img/sites/csc-desktop.webp', mobile: 'img/sites/csc-mobile.webp' } },
  { id: 'dah-lp', title: 'Homeland Security Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Political Candidate · Secretary of Homeland Security',
    color: 0, colors: [0, 5], thumb: GW + 'dah-thumb.webp', preview: GW + 'dah-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/dah-desktop.webp', mobile: 'img/sites/dah-mobile.webp' },
    // on open each colour column fades to its photo as its row of the headline fills in; the phone icon on the button jiggles and rings
    layers: { desktop: [
      { src: 'img/sites/dah-d-stage1.webp', x: 0.0, y: 0.0, w: 57.986, fx: 'xfade', seq: 0, g: 'hero', d: 1.0 },
      { src: 'img/sites/dah-d-stage2.webp', x: 33.333, y: 0.0, w: 33.333, fx: 'xfade', seq: 1, g: 'hero', d: 2.6 },
      { src: 'img/sites/dah-d-stage3.webp', x: 48.611, y: 0.0, w: 51.389, fx: 'xfade', seq: 2, g: 'hero', d: 4.2 },
      { src: 'img/sites/dah-icon-handset.webp', x: 40.781, y: 85.746, w: 2.413, fx: 'jiggle', d: 0 },
      { src: 'img/sites/dah-icon-outer.webp', x: 42.031, y: 85.712, w: 1.215, fx: 'ring', d: 0.12 },
      { src: 'img/sites/dah-icon-inner.webp', x: 41.979, y: 86.15, w: 0.816, fx: 'ring', d: 0 }],
      mobile: [
      { src: 'img/sites/dah-m-stage1.webp', x: 0.0, y: 0.0, w: 93.846, fx: 'xfade', seq: 0, g: 'hero', d: 1.0 },
      { src: 'img/sites/dah-m-stage2.webp', x: 33.333, y: 0.0, w: 54.872, fx: 'xfade', seq: 1, g: 'hero', d: 2.6 },
      { src: 'img/sites/dah-m-stage3.webp', x: 17.692, y: 0.0, w: 82.308, fx: 'xfade', seq: 2, g: 'hero', d: 4.2 },
      { src: 'img/sites/dah-icon-handset.webp', x: 19.364, y: 83.644, w: 8.019, fx: 'jiggle', d: 0 },
      { src: 'img/sites/dah-icon-outer.webp', x: 23.518, y: 83.603, w: 4.038, fx: 'ring', d: 0.12 },
      { src: 'img/sites/dah-icon-inner.webp', x: 23.345, y: 84.13, w: 2.712, fx: 'ring', d: 0 }] } },
  // an attack site: the money pattern drifts down behind the hero and the call to action, the five figures rise
  // behind the banner (on open, and on scroll at the end), and each set of cards flips to show its claims in view
  { id: 'fso-attack', title: 'Free-for-All Attack Landing Page', cat: 'web', tone: 'neg', meta: 'Landing Page · Attack',
    color: 1, colors: [1, 3], thumb: GW + 'fso-thumb.webp', preview: GW + 'fso-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/fso-desktop.webp', mobile: 'img/sites/fso-mobile.webp' },
    layers: { desktop: [
      { tile: 'img/sites/fso-pattern.webp', x: 0.0, y: 0.0, w: 100.0, h: 16.925, tw: 97.153, th: 18.073, dur: 5 },
      { src: 'img/sites/fso-d-over-hero.webp', x: 0.0, y: 0.0, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-d-abdul.webp', x: 0.119, y: 7.749, w: 28.881, fx: 'p-late-l', seq: 2, g: 'hero', d: 0, clip: [0.0, 7.749, 100.0, 9.176] },
      { src: 'img/sites/fso-d-mamdani.webp', x: 73.699, y: 7.859, w: 26.095, fx: 'p-late-r', seq: 3, g: 'hero', d: 0, clip: [0.0, 7.749, 100.0, 9.176] },
      { src: 'img/sites/fso-d-bernie.webp', x: 53.359, y: 7.986, w: 27.689, fx: 'p-mid-r', seq: 4, g: 'hero', d: 0, clip: [0.0, 7.749, 100.0, 9.176] },
      { src: 'img/sites/fso-d-aoc.webp', x: 17.859, y: 7.777, w: 24.128, fx: 'p-mid-l', seq: 5, g: 'hero', d: 0, clip: [0.0, 7.749, 100.0, 9.176] },
      { src: 'img/sites/fso-d-knick.webp', x: 32.04, y: 7.822, w: 28.178, fx: 'p-early', seq: 6, g: 'hero', d: 0, clip: [0.0, 7.749, 100.0, 9.176] },
      { src: 'img/sites/fso-d-shout-hero.webp', x: 0.0, y: 13.339, w: 100.0, fx: 'still' },
      { tile: 'img/sites/fso-pattern.webp', x: 0.0, y: 73.102, w: 100.0, h: 16.159, tw: 97.153, th: 18.073, dur: 5 },
      { src: 'img/sites/fso-d-over-cta.webp', x: 0.0, y: 73.102, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-d-abdul.webp', x: 0.119, y: 80.085, w: 28.881, fx: 'p-late-l', seq: 10, g: 'cta', d: 0, clip: [0.0, 80.085, 100.0, 9.176] },
      { src: 'img/sites/fso-d-mamdani.webp', x: 73.699, y: 80.195, w: 26.095, fx: 'p-late-r', seq: 11, g: 'cta', d: 0, clip: [0.0, 80.085, 100.0, 9.176] },
      { src: 'img/sites/fso-d-bernie.webp', x: 53.359, y: 80.322, w: 27.689, fx: 'p-mid-r', seq: 12, g: 'cta', d: 0, clip: [0.0, 80.085, 100.0, 9.176] },
      { src: 'img/sites/fso-d-aoc.webp', x: 17.859, y: 80.113, w: 24.128, fx: 'p-mid-l', seq: 13, g: 'cta', d: 0, clip: [0.0, 80.085, 100.0, 9.176] },
      { src: 'img/sites/fso-d-knick.webp', x: 32.04, y: 80.158, w: 28.178, fx: 'p-early', seq: 14, g: 'cta', d: 0, clip: [0.0, 80.085, 100.0, 9.176] },
      { src: 'img/sites/fso-d-shout-cta.webp', x: 0.0, y: 84.138, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-d-card0-q.webp', x: 9.792, y: 34.376, w: 14.306, fx: 'flipout', seq: 16, g: 'cards0', d: 0.0 },
      { src: 'img/sites/fso-d-card0-a.webp', x: 9.792, y: 34.376, w: 14.306, fx: 'flipin', seq: 17, g: 'cards0', d: 0.0 },
      { src: 'img/sites/fso-d-card1-q.webp', x: 26.319, y: 34.376, w: 14.306, fx: 'flipout', seq: 18, g: 'cards0', d: 0.07 },
      { src: 'img/sites/fso-d-card1-a.webp', x: 26.319, y: 34.376, w: 14.306, fx: 'flipin', seq: 19, g: 'cards0', d: 0.07 },
      { src: 'img/sites/fso-d-card2-q.webp', x: 42.847, y: 34.376, w: 14.306, fx: 'flipout', seq: 20, g: 'cards0', d: 0.14 },
      { src: 'img/sites/fso-d-card2-a.webp', x: 42.847, y: 34.376, w: 14.306, fx: 'flipin', seq: 21, g: 'cards0', d: 0.14 },
      { src: 'img/sites/fso-d-card3-q.webp', x: 59.375, y: 34.376, w: 14.306, fx: 'flipout', seq: 22, g: 'cards0', d: 0.21 },
      { src: 'img/sites/fso-d-card3-a.webp', x: 59.375, y: 34.376, w: 14.306, fx: 'flipin', seq: 23, g: 'cards0', d: 0.21 },
      { src: 'img/sites/fso-d-card4-q.webp', x: 75.903, y: 34.376, w: 14.306, fx: 'flipout', seq: 24, g: 'cards0', d: 0.28 },
      { src: 'img/sites/fso-d-card4-a.webp', x: 75.903, y: 34.376, w: 14.306, fx: 'flipin', seq: 25, g: 'cards0', d: 0.28 },
      { src: 'img/sites/fso-d-card5-q.webp', x: 18.056, y: 50.69, w: 14.306, fx: 'flipout', seq: 26, g: 'cards1', d: 0.0 },
      { src: 'img/sites/fso-d-card5-a.webp', x: 18.056, y: 50.69, w: 14.306, fx: 'flipin', seq: 27, g: 'cards1', d: 0.0 },
      { src: 'img/sites/fso-d-card6-q.webp', x: 34.583, y: 50.69, w: 14.306, fx: 'flipout', seq: 28, g: 'cards1', d: 0.07 },
      { src: 'img/sites/fso-d-card6-a.webp', x: 34.583, y: 50.69, w: 14.306, fx: 'flipin', seq: 29, g: 'cards1', d: 0.07 },
      { src: 'img/sites/fso-d-card7-q.webp', x: 51.111, y: 50.69, w: 14.306, fx: 'flipout', seq: 30, g: 'cards1', d: 0.14 },
      { src: 'img/sites/fso-d-card7-a.webp', x: 51.111, y: 50.69, w: 14.306, fx: 'flipin', seq: 31, g: 'cards1', d: 0.14 },
      { src: 'img/sites/fso-d-card8-q.webp', x: 67.639, y: 50.69, w: 14.306, fx: 'flipout', seq: 32, g: 'cards1', d: 0.21 },
      { src: 'img/sites/fso-d-card8-a.webp', x: 67.639, y: 50.69, w: 14.306, fx: 'flipin', seq: 33, g: 'cards1', d: 0.21 },
      { src: 'img/sites/fso-d-card9-q.webp', x: 18.056, y: 56.248, w: 14.306, fx: 'flipout', seq: 34, g: 'cards1', d: 0.28 },
      { src: 'img/sites/fso-d-card9-a.webp', x: 18.056, y: 56.248, w: 14.306, fx: 'flipin', seq: 35, g: 'cards1', d: 0.28 },
      { src: 'img/sites/fso-d-card10-q.webp', x: 34.583, y: 56.248, w: 14.306, fx: 'flipout', seq: 36, g: 'cards1', d: 0.35 },
      { src: 'img/sites/fso-d-card10-a.webp', x: 34.583, y: 56.248, w: 14.306, fx: 'flipin', seq: 37, g: 'cards1', d: 0.35 },
      { src: 'img/sites/fso-d-card11-q.webp', x: 51.111, y: 56.248, w: 14.306, fx: 'flipout', seq: 38, g: 'cards1', d: 0.42 },
      { src: 'img/sites/fso-d-card11-a.webp', x: 51.111, y: 56.248, w: 14.306, fx: 'flipin', seq: 39, g: 'cards1', d: 0.42 },
      { src: 'img/sites/fso-d-card12-q.webp', x: 67.639, y: 56.248, w: 14.306, fx: 'flipout', seq: 40, g: 'cards1', d: 0.49 },
      { src: 'img/sites/fso-d-card12-a.webp', x: 67.639, y: 56.248, w: 14.306, fx: 'flipin', seq: 41, g: 'cards1', d: 0.49 }],
      mobile: [
      { tile: 'img/sites/fso-pattern.webp', x: 0.0, y: 0.0, w: 100.0, h: 5.938, tw: 358.718, th: 20.194, dur: 5 },
      { src: 'img/sites/fso-m-over-hero.webp', x: 0.0, y: 0.0, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-m-abdul.webp', x: 0.116, y: 3.161, w: 28.878, fx: 'p-late-l', seq: 2, g: 'hero', d: 0, clip: [0.0, 3.161, 100.0, 2.777] },
      { src: 'img/sites/fso-m-mamdani.webp', x: 73.698, y: 3.195, w: 26.09, fx: 'p-late-r', seq: 3, g: 'hero', d: 0, clip: [0.0, 3.161, 100.0, 2.777] },
      { src: 'img/sites/fso-m-bernie.webp', x: 53.357, y: 3.233, w: 27.684, fx: 'p-mid-r', seq: 4, g: 'hero', d: 0, clip: [0.0, 3.161, 100.0, 2.777] },
      { src: 'img/sites/fso-m-aoc.webp', x: 17.857, y: 3.17, w: 24.123, fx: 'p-mid-l', seq: 5, g: 'hero', d: 0, clip: [0.0, 3.161, 100.0, 2.777] },
      { src: 'img/sites/fso-m-knick.webp', x: 32.039, y: 3.183, w: 28.177, fx: 'p-early', seq: 6, g: 'hero', d: 0, clip: [0.0, 3.161, 100.0, 2.777] },
      { src: 'img/sites/fso-m-shout-hero.webp', x: 0.0, y: 4.774, w: 100.0, fx: 'still' },
      { tile: 'img/sites/fso-pattern.webp', x: 0.0, y: 77.265, w: 100.0, h: 4.89, tw: 358.718, th: 20.194, dur: 5 },
      { src: 'img/sites/fso-m-over-cta.webp', x: 0.0, y: 77.265, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-m-abdul.webp', x: 0.116, y: 79.379, w: 28.878, fx: 'p-late-l', seq: 10, g: 'cta', d: 0, clip: [0.0, 79.379, 100.0, 2.777] },
      { src: 'img/sites/fso-m-mamdani.webp', x: 73.698, y: 79.412, w: 26.09, fx: 'p-late-r', seq: 11, g: 'cta', d: 0, clip: [0.0, 79.379, 100.0, 2.777] },
      { src: 'img/sites/fso-m-bernie.webp', x: 53.357, y: 79.45, w: 27.684, fx: 'p-mid-r', seq: 12, g: 'cta', d: 0, clip: [0.0, 79.379, 100.0, 2.777] },
      { src: 'img/sites/fso-m-aoc.webp', x: 17.857, y: 79.387, w: 24.123, fx: 'p-mid-l', seq: 13, g: 'cta', d: 0, clip: [0.0, 79.379, 100.0, 2.777] },
      { src: 'img/sites/fso-m-knick.webp', x: 32.039, y: 79.401, w: 28.177, fx: 'p-early', seq: 14, g: 'cta', d: 0, clip: [0.0, 79.379, 100.0, 2.777] },
      { src: 'img/sites/fso-m-shout-cta.webp', x: 0.0, y: 80.608, w: 100.0, fx: 'still' },
      { src: 'img/sites/fso-m-card0-q.webp', x: 3.077, y: 23.681, w: 44.872, fx: 'flipout', seq: 16, g: 'cards0', d: 0.0 },
      { src: 'img/sites/fso-m-card0-a.webp', x: 3.077, y: 23.681, w: 44.872, fx: 'flipin', seq: 17, g: 'cards0', d: 0.0 },
      { src: 'img/sites/fso-m-card1-q.webp', x: 52.051, y: 23.681, w: 44.872, fx: 'flipout', seq: 18, g: 'cards0', d: 0.07 },
      { src: 'img/sites/fso-m-card1-a.webp', x: 52.051, y: 23.681, w: 44.872, fx: 'flipin', seq: 19, g: 'cards0', d: 0.07 },
      { src: 'img/sites/fso-m-card2-q.webp', x: 3.077, y: 27.997, w: 44.872, fx: 'flipout', seq: 20, g: 'cards0', d: 0.14 },
      { src: 'img/sites/fso-m-card2-a.webp', x: 3.077, y: 27.997, w: 44.872, fx: 'flipin', seq: 21, g: 'cards0', d: 0.14 },
      { src: 'img/sites/fso-m-card3-q.webp', x: 52.051, y: 27.997, w: 44.872, fx: 'flipout', seq: 22, g: 'cards0', d: 0.21 },
      { src: 'img/sites/fso-m-card3-a.webp', x: 52.051, y: 27.997, w: 44.872, fx: 'flipin', seq: 23, g: 'cards0', d: 0.21 },
      { src: 'img/sites/fso-m-card4-q.webp', x: 27.564, y: 32.313, w: 44.872, fx: 'flipout', seq: 24, g: 'cards0', d: 0.28 },
      { src: 'img/sites/fso-m-card4-a.webp', x: 27.564, y: 32.313, w: 44.872, fx: 'flipin', seq: 25, g: 'cards0', d: 0.28 },
      { src: 'img/sites/fso-m-card5-q.webp', x: 3.077, y: 45.683, w: 44.872, fx: 'flipout', seq: 26, g: 'cards1', d: 0.0 },
      { src: 'img/sites/fso-m-card5-a.webp', x: 3.077, y: 45.683, w: 44.872, fx: 'flipin', seq: 27, g: 'cards1', d: 0.0 },
      { src: 'img/sites/fso-m-card6-q.webp', x: 52.051, y: 45.683, w: 44.872, fx: 'flipout', seq: 28, g: 'cards1', d: 0.07 },
      { src: 'img/sites/fso-m-card6-a.webp', x: 52.051, y: 45.683, w: 44.872, fx: 'flipin', seq: 29, g: 'cards1', d: 0.07 },
      { src: 'img/sites/fso-m-card7-q.webp', x: 3.077, y: 49.999, w: 44.872, fx: 'flipout', seq: 30, g: 'cards1', d: 0.14 },
      { src: 'img/sites/fso-m-card7-a.webp', x: 3.077, y: 49.999, w: 44.872, fx: 'flipin', seq: 31, g: 'cards1', d: 0.14 },
      { src: 'img/sites/fso-m-card8-q.webp', x: 52.051, y: 49.999, w: 44.872, fx: 'flipout', seq: 32, g: 'cards1', d: 0.21 },
      { src: 'img/sites/fso-m-card8-a.webp', x: 52.051, y: 49.999, w: 44.872, fx: 'flipin', seq: 33, g: 'cards1', d: 0.21 },
      { src: 'img/sites/fso-m-card9-q.webp', x: 3.077, y: 54.315, w: 44.872, fx: 'flipout', seq: 34, g: 'cards1', d: 0.28 },
      { src: 'img/sites/fso-m-card9-a.webp', x: 3.077, y: 54.315, w: 44.872, fx: 'flipin', seq: 35, g: 'cards1', d: 0.28 },
      { src: 'img/sites/fso-m-card10-q.webp', x: 52.051, y: 54.315, w: 44.872, fx: 'flipout', seq: 36, g: 'cards1', d: 0.35 },
      { src: 'img/sites/fso-m-card10-a.webp', x: 52.051, y: 54.315, w: 44.872, fx: 'flipin', seq: 37, g: 'cards1', d: 0.35 },
      { src: 'img/sites/fso-m-card11-q.webp', x: 3.077, y: 58.631, w: 44.872, fx: 'flipout', seq: 38, g: 'cards1', d: 0.42 },
      { src: 'img/sites/fso-m-card11-a.webp', x: 3.077, y: 58.631, w: 44.872, fx: 'flipin', seq: 39, g: 'cards1', d: 0.42 },
      { src: 'img/sites/fso-m-card12-q.webp', x: 52.051, y: 58.631, w: 44.872, fx: 'flipout', seq: 40, g: 'cards1', d: 0.49 },
      { src: 'img/sites/fso-m-card12-a.webp', x: 52.051, y: 58.631, w: 44.872, fx: 'flipin', seq: 41, g: 'cards1', d: 0.49 }] } },
  { id: 'sen-lp', title: 'US Senate Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Political Candidate · US Senate',
    color: 1, colors: [1, 5], thumb: GW + 'sen-thumb.webp', preview: GW + 'sen-preview', media: { ar: 800 / 666 },
    shots: { desktop: 'img/sites/sen-desktop.webp', mobile: 'img/sites/sen-mobile.webp' },
    // the hero loops through its three states (Faith, Family, Freedom): the photo and the script word swap, each fading in over the last
    layers: { desktop: [
      { src: 'img/sites/sen-d-faith.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -6 },
      { src: 'img/sites/sen-d-family.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -1 },
      { src: 'img/sites/sen-d-freedom.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -11 }],
      mobile: [
      { src: 'img/sites/sen-m-faith.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -6 },
      { src: 'img/sites/sen-m-family.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -1 },
      { src: 'img/sites/sen-m-freedom.webp', x: 0, y: 0, w: 100, fx: 'cycle3', d: -11 }] } },
  { id: 'ag-site', title: 'Attorney General Website', cat: 'web', tone: 'pos', meta: '4 Page Website · Political Candidate · State Attorney General',
    color: 0, colors: [0, 5], thumb: GW + 'ag-thumb.webp',
    shots: { desktop: 'img/sites/ag-desktop.webp', mobile: 'img/sites/ag-mobile.webp' },
    // when the Nevada photo scrolls into view, three fireworks pop one at a time: the stars and the spangle behind the photo, the red lines over it
    layers: { desktop: [
      { src: 'img/sites/ag-fw-stars.webp', x: 1.667, y: 43.456, w: 30.0, fx: 'pop', seq: 0, g: 'fw', d: 0, t: 1.0 },
      { src: 'img/sites/ag-fw-spangle.webp', x: 26.528, y: 48.211, w: 25.451, fx: 'pop', seq: 1, g: 'fw', d: 0.25, t: 0.4 },
      { src: 'img/sites/ag-photo.webp', x: 12.913, y: 45.474, w: 28.403, fx: 'still' },
      { src: 'img/sites/ag-fw-lines.webp', x: 9.097, y: 58.555, w: 24.444, fx: 'pop', seq: 2, g: 'fw', d: 0.5, t: 0.6 }],
      mobile: [
      { src: 'img/sites/ag-fw-stars.webp', x: -6.378, y: 35.345, w: 66.462, fx: 'pop', seq: 0, g: 'fw', d: 0, t: 1.0 },
      { src: 'img/sites/ag-fw-spangle.webp', x: 48.699, y: 38.008, w: 56.385, fx: 'pop', seq: 1, g: 'fw', d: 0.25, t: 0.4 },
      { src: 'img/sites/ag-photo.webp', x: 18.538, y: 36.475, w: 62.923, fx: 'still' },
      { src: 'img/sites/ag-fw-lines.webp', x: 10.084, y: 43.8, w: 54.154, fx: 'pop', seq: 2, g: 'fw', d: 0.5, t: 0.6 }] } },
  // a congressional campaign site: full home pages from Morgan's PDFs; the card shows the top 1200px of the desktop page, like the travel site
  { id: 'alfonso-site', title: 'Congressional Website', cat: 'web', tone: 'pos', meta: 'Website · 5 Pages · Congressional',
    color: 0, colors: [0, 5], thumb: GW + 'alfonso-thumb.webp',
    shots: { desktop: 'img/sites/alfonso-desktop.webp', mobile: 'img/sites/alfonso-mobile.webp' } },
  // a state senate campaign site: captured from the live site, with the hero type and sign-up form put back to Morgan's design
  { id: 'arroyo-site', title: 'State Senate Website', cat: 'web', tone: 'pos', meta: '5 Page Website · State Senate',
    color: 5, colors: [5, 0], thumb: GW + 'arroyo-thumb.webp',
    shots: { desktop: 'img/sites/arroyo-desktop.webp', mobile: 'img/sites/arroyo-mobile.webp' } }
];

/* Case study pieces the fortune teller can also land on (they live on the case study pages, not in the gallery).
   Same shape as a gallery piece; cs is the case study they come from, so the fortune can link to it.
   pages: full-length web pages that scroll inside the lightbox, one per view. */
const CASE_FORTUNES = (() => {
  const TYP = 'img/work/titanium/pages/', SCP = 'img/work/sams/pages/', GLP = 'img/work/greenlight/pages/', SC = 'img/work/sams/', GP = 'img/work/gangplank/';
  const fold = n => ({ fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 612 / 792, panels: [396, 396, 0], inside: SC + 'mailer-' + n + '-inside.webp', outside: SC + 'mailer-' + n + '-outside.webp' } });
  const flight = n => {   // the social video first, then the five display ads
    const gifs = ['sky', 'tall', 'leader', 'rect', 'med'].map(k => SC + 'ad-' + n + '-' + k + '.gif');
    return { videos: [SC + 'ad-' + n + '-social'], ars: [1200 / 628], images: [null, ...gifs] };
  };
  const ty = ['home', 'ashley', 'studio', 'schedule', 'retreats', 'tucson', 'training', 'virtual', 'blog', 'pricing', 'special', 'contact'];
  const gl = ['home', 'offer', 'pulse', 'dash', 'contact'];
  return [
    { id: 'cs-ty-site', title: 'Titanium Yoga Website', cat: 'web', tone: 'pos', meta: '12 Page Website · Yoga Studio', cs: 'titanium-yoga',
      views: ty.length, color: 5, colors: [5, 7], media: { pages: ty.map(n => TYP + 'ty-' + n + '-d.webp') } },
    { id: 'cs-ty-logo', title: 'Titanium Yoga Logo', cat: 'brand', tone: 'pos', meta: 'Logo Design · Yoga Studio', cs: 'titanium-yoga',
      views: 1, color: 5, colors: [5, 7], media: { images: ['img/work/titanium/logo-on-blue.webp'] } },
    { id: 'cs-sc-bulk', title: 'All The Savings Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 1, color: 5, colors: [5, 7], media: { pages: [SCP + 'sc-bulk-d.webp'] } },
    { id: 'cs-sc-hh', title: 'Hosting Season Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 1, color: 5, colors: [5, 2], media: { pages: [SCP + 'sc-hh-d.webp'] } },
    { id: 'cs-sc-costco', title: 'Naughty Or Nice Landing Page', cat: 'web', tone: 'pos', meta: 'Landing Page · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 1, color: 5, colors: [5, 7], media: { pages: [SCP + 'sc-costco-d.webp'] } },
    { id: 'cs-sc-joy', title: 'Find The Joy Mailer', cat: 'print', tone: 'pos', meta: 'Singlefold Mailer · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 3, color: 5, colors: [5], media: fold('costco') },
    { id: 'cs-sc-crackers', title: 'Buy In Bulk Flight', cat: 'digital', tone: 'pos', meta: 'Social and Display Ads · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 6, video: true, color: 5, colors: [5, 7], media: flight('crackers') },
    { id: 'cs-sc-diapers', title: 'Diapers Flight', cat: 'digital', tone: 'pos', meta: 'Social and Display Ads · Retail Membership · Sam’s Club', cs: 'sams-club',
      views: 6, video: true, color: 5, colors: [5], media: flight('diapers') },
    { id: 'cs-gp-logo', title: 'Gangplank Logo', cat: 'brand', tone: 'pos', meta: 'Logo Design · Restaurant', cs: 'gangplank',
      views: 2, color: 2, colors: [2, 1, 5], media: { images: [GP + 'logo-sheet-light.webp', GP + 'logo-sheet-dark.webp'] } },
    { id: 'cs-gl-site', title: 'Greenlight Analytics Website', cat: 'web', tone: 'pos', meta: '5 Page Website · Data Analytics', cs: 'greenlight-analytics',
      views: gl.length, color: 5, colors: [5, 0], media: { pages: gl.map(n => GLP + n + '-d.webp') } }
  ];
})();
