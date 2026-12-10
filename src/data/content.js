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
  ['sunrisehill-glamping', 'Sunrisehill Glamping', 'Instagram · Facebook'],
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
      infla('post-montegeneral', 'Post: This Sunday, come jump at Montegeneral mall, with a red and blue bounce castle'),
      infla('post-water-slide', 'Post: We bring the fun from Pérez Zeledón to Puerto Jiménez, with kids on an inflatable water slide'),
      infla('post-puerto-jimenez', 'Post: Inflafest is now in Puerto Jiménez, with an aerial photo of the town pier'),
    ],
    [
      infla('post-best-fun', 'Post: Our inflatables are the most fun, with a girl lying on the grass'),
      infla('post-best-party', 'Post: Kids want the best party, with a boy jumping'),
      infla('post-we-travel', 'Post: Did you know we serve events from Pérez Zeledón to Puerto Jiménez? With a girl jumping'),
      infla('post-at-an-event', 'Post: Kids want the best party, with an inflatable set up at an event'),
    ],
    [
      infla('post-water-park', 'Post: Our inflatables are the most fun, with kids splashing in an inflatable water park'),
      infla('post-blue-castle', 'Post: Kids want the best party, with a blue castle and slide'),
      infla('post-pink-castle', 'Post: Run out of ways to entertain the kids? With a pink bounce castle'),
      infla('post-holiday-party', 'Post: Holiday party, rent your favorite inflatable'),
    ],
    [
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

export const allBrands = [...brands, inflafest, ...upcoming]
export const shownBrands = allBrands.filter((b) => b.rows.length)

export const contentPieces = shownBrands.flatMap((b) => b.rows.flat())
