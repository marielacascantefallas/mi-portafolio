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

export const contentPieces = brands.flatMap((b) => b.rows.flat())
