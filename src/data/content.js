// Content Studio: social media and campaign work, one entry per brand.
// Add a brand here and it shows in the list and on the desk fan.
const IMG = import.meta.glob('../assets/content/*/*.webp', { eager: true, import: 'default' })
const img = (brand, name) => IMG[`../assets/content/${brand}/${name}.webp`]

const piece = (brand, name, alt, w, h) => ({
  src: img(brand, name),
  thumb: img(brand, `${name}-thumb`),
  alt,
  w,
  h,
})

const gexp = (name, alt, poster) => piece('gexp', name, alt, poster ? 1200 : 1080, poster ? 1600 : 1350)

export const brands = [
  {
    slug: 'gexp-software',
    name: 'GEXP Software',
    platforms: 'Instagram · Facebook',
    kind: 'Software and web design agency',
    // Rows of the collage. Pieces in a row keep their own proportions.
    rows: [
      [
        gexp('poster-businesses', 'Poster: Digital solutions for growing businesses, with a keel-billed toucan on a mossy branch', true),
        gexp('post-future', 'Post: The future of sales is digital, with a phone showing a GEXP website', false),
        gexp('post-losing-sales', 'Post: Why are you losing sales? A team member offers a free first consultation', false),
      ],
      [
        gexp('poster-starter', 'Package poster: Starter, $800, with a red-eyed tree frog on a leaf', true),
        gexp('poster-expansion', 'Package poster: Expansion, $1,600, with a scarlet macaw in flight', true),
        gexp('poster-ecommerce-pro', 'Package poster: E-commerce Pro, $2,200, with a red-eyed tree frog on moss', true),
      ],
      [
        gexp('post-digital-products', 'Post: Digital products for small businesses, with a laptop showing transparent pricing', false),
        gexp('post-costa-rica', 'Post: Grow your business in Costa Rica, with local support and services', false),
        gexp('post-solutions', 'Post: Explore our solutions, with a laptop and phone on a rock', false),
        gexp('post-budgets', 'Post: Solutions for different budgets, with tablets showing pricing', false),
        gexp('post-transform', 'Post: Transform your business with GEXP Software, with a team member and a megaphone', false),
      ],
    ],
  },
]

// Brands waiting for their pieces. They show up as soon as `rows` has images.
const upcoming = [
  ['social-club', 'Social Club', 'Instagram · TikTok'],
  ['pico-mar-villas', 'Pico Mar Villas', 'Instagram · Facebook'],
  ['pura-vita', 'Pura Vita', 'Instagram · Facebook'],
  ['cafe-esperanza', 'Café Esperanza', 'Instagram · Facebook'],
  ['concept-work', 'Concept work', 'Example designs'],
].map(([slug, name, platforms]) => ({ slug, name, platforms, kind: 'Social media', rows: [] }))

// Inflafest: party rentals in Pérez Zeledón.
const infla = (name, alt) => piece('inflafest', name, alt, 1080, 1350)

const inflafest = {
  slug: 'inflafest',
  name: 'Inflafest',
  platforms: 'Instagram · Facebook',
  kind: 'Social media, Meta ads and SEO',
  rows: [
    [
      infla('post-water-slide', 'Post: We bring the fun from Pérez Zeledón to Puerto Jiménez, with kids on an inflatable water slide'),
      infla('post-puerto-jimenez', 'Post: Inflafest is now in Puerto Jiménez, with an aerial photo of the town pier'),
      infla('post-we-travel', 'Post: Did you know we serve events from Pérez Zeledón to Puerto Jiménez? With a girl jumping'),
    ],
    [
      infla('post-best-fun', 'Post: Our inflatables are the most fun, with a girl lying on the grass'),
      infla('post-best-party', 'Post: Kids want the best party, with a boy jumping'),
      infla('post-at-an-event', 'Post: Kids want the best party, with an inflatable set up at an event'),
      infla('post-blue-castle', 'Post: Kids want the best party, with a blue castle and slide'),
    ],
    [
      infla('post-holiday-party', 'Post: Holiday party, rent your favorite inflatable'),
      infla('post-year-end', 'Post: The end of the year is near, with an inflatable water slide'),
      infla('post-december', 'Post: This December, rent your favorite inflatable for parties and events'),
      infla('post-vacation', 'Post: Vacation is here, have you booked your inflatable?'),
    ],
  ],
  story: {
    eyebrow: 'Inflafest · Instagram, Facebook, Meta ads and SEO',
    lead: 'Small, steady Meta ads across the south of Costa Rica that doubled sales compared with 2025.',
    meta: [
      ['Period', 'Since January 2026'],
      ['Area', 'Pérez Zeledón, Uvita and Puerto Jiménez'],
      ['Ad budget', '$10 a day, Monday to Friday'],
      ['My role', 'Content, Meta ads, strategy and website SEO'],
    ],
    stats: [
      ['2x', 'sales compared with 2025'],
      ['+75%', 'WhatsApp sales coming from Instagram since January'],
      ['+60%', 'followers since January'],
      ['~$500', 'in earnings each weekend'],
    ],
    sections: [
      {
        label: 'The brand',
        title: 'Party rentals in Pérez Zeledón',
        paras: [
          'Inflafest rents bounce houses, pools, water slides and furniture for kids’ parties and events in Pérez Zeledón, Costa Rica.',
        ],
      },
      {
        label: 'The approach',
        title: 'Weekday ads, weekend sales',
        paras: [
          'Since the start of 2026, Meta ads have run every week from Monday to Friday at $10 a day, covering the whole southern area from Pérez Zeledón to Uvita and Puerto Jiménez.',
          'The ads and content send people to WhatsApp, where bookings close during the week, so the weekends bring in around $500 in earnings.',
        ],
      },
      {
        label: 'Search',
        title: 'SEO that leads to the social profiles',
        paras: [
          'I also worked on the SEO of inflafest.com so more people searching on Google find the brand and its Instagram and Facebook pages.',
        ],
      },
      {
        label: 'Audience today',
        title: '419 followers on Instagram and 374 on Facebook',
        paras: [
          'A small, local audience that grew 60% since January. With that base, WhatsApp sales from Instagram went up 75% and total sales doubled compared with 2025.',
        ],
      },
    ],
  },
}

// Sunrisehill Glamping: accounts opened from zero in 2024.
const sun = (name, alt) => piece('sunrisehill', name, alt, 1080, 1440)

const sunrisehill = {
  slug: 'sunrisehill-glamping',
  name: 'Sunrisehill Glamping',
  platforms: 'Instagram · Facebook',
  kind: 'Social media, Meta ads and SEO',
  rows: [
    [
      sun('post-special-price', 'Post: Special price, $90 per night, with an aerial view of three domes on a green hillside'),
      sun('post-mountain-getaway', 'Post: How about a mountain getaway? With a balcony looking over the mountains'),
      sun('post-great-outdoors', 'Post: Explore the great outdoors, a map from the glamping to Nauyaca Waterfalls with a free ATV shuttle'),
    ],
    [
      sun('post-atv-tours', 'Post: Explore nature, ask for our ATV tours'),
      sun('post-accessible-suite', 'Post: Have you seen our accessible suite? With a private balcony, parking and bathroom'),
      sun('post-suite-waterfall', 'Post: Have you seen our accessible suite? Over a photo of a waterfall'),
      sun('post-seasonal-pricing', 'Post: Exclusive seasonal pricing, $90 per night, inside a dome'),
      sun('post-dome', 'Post: Rooms from $90 a night, with a bed inside a white dome'),
    ],
  ],
  story: {
    eyebrow: 'Sunrisehill Glamping · Instagram, Facebook, Meta ads and SEO',
    lead: 'Social accounts opened from zero that became a steady source of weekend bookings.',
    meta: [
      ['Period', 'January to December 2024'],
      ['Area', 'Pérez Zeledón, Uvita and Puerto Jiménez'],
      ['Ad budget', '$15 a week, Monday to Friday'],
      ['Channels', 'Instagram, Facebook, website and Airbnb'],
    ],
    stats: [
      ['+75%', 'website and Airbnb sales coming from social media'],
      ['~$600', 'in earnings each weekend'],
      ['1,000', 'Instagram followers by the end of 2024, from 0'],
      ['1,000', 'Facebook followers by the end of 2024, from 0'],
    ],
    sections: [
      {
        label: 'The brand',
        title: 'A glamping in the south of Costa Rica',
        paras: [
          'Domes and an accessible suite in the mountains of the southern zone, close to Nauyaca Waterfalls, with ATV tours. Guests book through the website and Airbnb.',
        ],
      },
      {
        label: 'Starting point',
        title: 'No accounts, no audience, no ads',
        table: {
          head: ['Indicator', 'January 2024', 'Reading'],
          rows: [
            ['Instagram followers', '0', 'New account'],
            ['Facebook followers', '0', 'New page'],
            ['Meta ads', '$0', 'No active ads'],
            ['Website SEO', 'Not optimized', 'No search KPIs defined'],
          ],
        },
      },
      {
        label: 'Objectives',
        title: 'Four goals for the year',
        list: [
          ['Build a community from zero.', 'Reach an audience of its own on Instagram and Facebook that knows the glamping.'],
          ['Fill the weekends.', 'Use weekday ads so people book before the weekend.'],
          ['Take bookings to measurable channels.', 'Send social traffic to the website and Airbnb.'],
          ['Be found on Google.', 'Optimize the site with SEO and measure it with clear KPIs.'],
        ],
        note: 'Audience: people who live in or travel through the south of Costa Rica looking for a weekend getaway in nature.',
      },
      {
        label: 'Meta ads',
        title: '$15 a week that fills the weekends',
        paras: [
          'Small and steady: ads from Monday to Friday, when people plan their getaway, so bookings land on the weekend. Every ad sends people to book on the website or Airbnb.',
        ],
        table: {
          head: ['Concept', 'Per week', 'Year 2024'],
          rows: [
            ['Ad spend', '$15', '$780 (52 weeks)'],
            ['Earnings per weekend', '~$600', '~$31,200 (estimated)'],
            ['Return per ad dollar', '~$40', '~$40 (estimated)'],
          ],
        },
        note: 'The yearly total and the return are estimates based on an average of $600 per weekend over 52 weeks.',
      },
      {
        label: 'Social media',
        title: 'A community built from zero',
        list: [
          ['Setup.', 'Instagram and Facebook accounts created with profile, description and a booking link.'],
          ['Content.', 'Pieces that show the glamping experience: the domes, the suite, the views and the tours.'],
          ['Link to sales.', 'Every channel leads to booking on the website or Airbnb.'],
        ],
        table: {
          head: ['Network', 'January 2024', 'December 2024', 'December 2026'],
          rows: [
            ['Instagram', '0', '1,000', '2,842'],
            ['Facebook', '0', '1,000', '1,900'],
            ['Total', '0', '2,000', '4,742'],
          ],
        },
      },
      {
        label: 'Website SEO',
        title: 'Search and behavior KPIs',
        paras: [
          'SEO was implemented on the site and measured on two fronts: how people find Sunrisehill on Google, and what they do once they arrive.',
        ],
        table: {
          head: ['Where', 'KPIs'],
          rows: [
            ['Google (Search Console)', 'Search impressions, clicks, CTR, average position'],
            ['On the site (GA4)', 'New users, engagement rate, average engagement time, pages per session, key events (forms, WhatsApp clicks, bookings), conversion rate'],
          ],
        },
      },
      {
        label: 'Learnings',
        title: 'What 2024 taught',
        list: [
          ['Consistency matters more than budget.', '$15 a week all year kept bookings coming in every weekend.'],
          ['Advertise on weekdays to sell the weekend.', 'Ads run while people plan their getaway.'],
          ['Targeting close by works.', 'Focusing on Pérez Zeledón, Uvita and Puerto Jiménez put the budget on people who can get there easily.'],
          ['Social, website and Airbnb work together.', 'Social media creates the interest and the booking channels turn it into sales.'],
        ],
      },
    ],
  },
}

export const allBrands = [...brands, inflafest, sunrisehill, ...upcoming]
export const shownBrands = allBrands.filter((b) => b.rows.length)

export const contentPieces = shownBrands.flatMap((b) => b.rows.flat())
