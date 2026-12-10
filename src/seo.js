import { caseProjects } from './data/projects'

export const SITE = 'https://marielacascante.com'
const NAME = 'Mariela Cascante'

const PAGES = {
  '/': {
    title: 'Mariela Cascante | Graphic, UX/UI and Product Designer in Costa Rica',
    description:
      'Mariela Cascante is a graphic, UX/UI and product designer in Costa Rica. She designs brand identities, packaging, social media content, websites and SaaS products.',
  },
  '/work': {
    title: 'Work | Mariela Cascante, Designer in Costa Rica',
    description:
      'Case studies by Mariela Cascante, graphic, UX/UI and product designer in Costa Rica: the brand and website of Weebtech, a search visibility studio, a multi-brand design system, an AI inbox for accounting firms, a booking panel for tour operators and client websites.',
  },
  '/about': {
    title: 'About | Mariela Cascante, UX/UI Designer in Costa Rica',
    description:
      'About Mariela Cascante, a graphic, UX/UI and product designer based in Costa Rica with nearly five years in UX and brand: capabilities, tools and experience.',
  },
  '/content': {
    title: 'Content Studio | Mariela Cascante, Social Media and Content Designer',
    description:
      'Social media and campaign work by Mariela Cascante: content pieces, ads, content strategy and KPIs for brands like GEXP Software.',
  },
  '/contact': {
    title: 'Contact | Mariela Cascante, Designer in Costa Rica',
    description:
      'Hire Mariela Cascante, graphic, UX/UI and product designer in Costa Rica, for a full-time role or a freelance project.',
  },
}

export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (PAGES[path]) return { ...PAGES[path], url: `${SITE}${path === '/' ? '/' : path}` }
  const slug = path.startsWith('/work/') ? path.slice(6) : null
  const p = caseProjects.find((x) => x.slug === slug)
  if (p) {
    return {
      title: `${p.title} case study | ${NAME}, Designer`,
      description: p.description,
      url: `${SITE}/work/${p.slug}`,
      image: p.image || p.cover,
    }
  }
  return { ...PAGES['/'], url: `${SITE}/` }
}

export const ROUTES = ['/', '/work', '/content', '/about', '/contact', ...caseProjects.map((p) => p.link)]
