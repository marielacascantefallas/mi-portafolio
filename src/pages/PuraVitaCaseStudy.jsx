import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { caseProjects as projects } from '../data/projects'
import logoLoop from '../assets/projects/pura-vita/video/logo-loop.mp4'
import logoLoopPoster from '../assets/projects/pura-vita/video/logo-loop-poster.webp'
import stickersPop from '../assets/projects/pura-vita/video/stickers-pop.mp4'
import stickersPopPoster from '../assets/projects/pura-vita/video/stickers-pop-poster.webp'
import '../components/CaseStudy/ProjectCaseStudy.css'
import '../components/CaseStudy/TramaCaseStudy.css'
import '../components/CaseStudy/HiloCaseStudy.css'
import '../components/CaseStudy/WeebtechCaseStudy.css'

// Pura Vita: client project. A brand from scratch for a Costa Rican produce
// business that sells at local markets: logo system, color and stickers,
// packaging and labels, market applications and social media.

const IMG = import.meta.glob('../assets/projects/pura-vita/*.webp', { eager: true, import: 'default' })
const img = (name) => IMG[`../assets/projects/pura-vita/${name}.webp`]
const SIZE = {
  slide: [2000, 1194],
  board: [2000, 1500],
  wide: [2000, 800],
  post: [1400, 1750],
  story: [1080, 1920],
  phone: [900, 1838],
  poster: [1400, 1981],
}

const SECTIONS = [
  { id: 'context', label: 'Context' },
  { id: 'market', label: 'The market' },
  { id: 'problem', label: 'Problem and approach' },
  { id: 'logo', label: 'Logo system' },
  { id: 'color', label: 'Color and stickers' },
  { id: 'packaging', label: 'Packaging and labels' },
  { id: 'stall', label: 'At the market' },
  { id: 'social', label: 'Social media' },
  { id: 'next', label: 'Decisions and learnings' },
]

const STATS = [
  { value: '79', label: 'farmers’ markets operate in Costa Rica, with about 7,500 producer groups selling side by side', source: 'El Financiero; Perspectivas Rurales, UNA' },
  { value: '47%', label: 'of Costa Rican shoppers choose a product by its price first, and 25% by its quality', source: 'CNS, Estado de la Sostenibilidad en Costa Rica 2026' },
  { value: '83%', label: 'of Costa Rican shoppers need proof before they believe a company’s claims', source: 'CNS, Estado de la Sostenibilidad en Costa Rica 2026' },
]

const PALETTE = [
  ['#0A4737', 'Deep green'],
  ['#93B43A', 'Lime'],
  ['#F1CA13', 'Sun yellow'],
  ['#CE0316', 'Tomato red'],
  ['#EA5F33', 'Carrot orange'],
  ['#EC59B2', 'Flower pink'],
  ['#002154', 'Night blue'],
  ['#7EA6DE', 'Blueberry'],
  ['#F4EAE9', 'Cream'],
]

const DECISIONS = [
  {
    title: 'One mark, three ways to use it',
    why: 'The horizontal logo fits long labels and signs, the stacked logo fits crates, posters and square posts, and the isotype works alone on caps, uniforms and the smallest stickers. Every surface at the market has a version that fits.',
  },
  {
    title: 'A palette taken from the produce',
    why: 'Nine colors come straight from what Pura Vita sells: tomato red, carrot orange, lime, blueberry, sun yellow and the deep green of the leaves, with a warm cream as the base. The brand looks like the stall it lives on.',
  },
  {
    title: 'Labels that answer before anyone asks',
    why: 'Shoppers need proof, not promises. Every label carries the product, “100% Organic | No Chemicals”, calories, weight and fat, plus nutrition facts and a barcode on the wrap version, so the claim is printed where people decide.',
  },
  {
    title: 'Stickers as the brand’s voice',
    why: 'A family of produce icons and words like “freshh”, “wow” and “Juicy” turns every lemon, box and bag into a branded piece. They are cheap to print, easy to apply by hand and fun to share on social media.',
  },
  {
    title: 'The brand on the people and the crates',
    why: 'At a market the people and the crates are the store. Uniforms, caps, aprons and crates carry the isotype, so the stall reads as Pura Vita from across the aisle.',
  },
  {
    title: 'Motion from the logo alone',
    why: 'The logo animation moves through the three versions of the logo in one continuous loop, in brand green only. Extra fruit and splashes were tested and removed: the motion had to come from the mark itself.',
  },
]

const LEARNINGS = [
  'For a small food business the problem is not a lack of good product, it is being seen and trusted next to dozens of stalls selling the same thing. Design work has to answer that, piece by piece.',
  'A label system matters more than one beautiful label: once the layout for tomatoes and blueberries was set, any new product fits the same grid.',
  'Mockups built from the real artwork look more honest than generated ones. When a render looked artificial, rebuilding it from the actual label and sticker files fixed it.',
  'The next step is to measure it: sales per market day before and after the new stall, and which pieces bring messages on social media.',
]

function SectionHead({ id, title }) {
  return (
    <h2 className="case-study__section-heading" id={`${id}-label`}>
      {title}
    </h2>
  )
}

function Fig({ name, size = 'slide', alt, caption, eager = false }) {
  const [w, h] = SIZE[size]
  return (
    <figure className="trama-cs__figure wb-cs__slide">
      <img src={img(name)} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Pair({ children, three = false }) {
  return <div className={`wb-cs__pair${three ? ' pv-cs__three' : ''}`}>{children}</div>
}

/** Muted loop that plays on its own unless the visitor prefers reduced motion. Controls let anyone pause it. */
function Video({ src, poster, label, caption }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.play().catch(() => {})
  }, [])
  return (
    <figure className="trama-cs__figure wb-cs__video pv-cs__video">
      <video ref={ref} src={src} poster={poster} muted loop playsInline controls preload="metadata" width="720" height="900" aria-label={label} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export default function PuraVitaCaseStudy() {
  const navigate = useNavigate()

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented) navigate('/work')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate])

  const jumpTo = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 24, behavior: reduce ? 'auto' : 'smooth' })
    el.focus({ preventScroll: true })
  }

  const index = projects.findIndex((p) => p.slug === 'pura-vita')
  const next = index >= 0 ? projects[(index + 1) % projects.length] : null
  const nextHasPage = next && next.slug !== 'pura-vita' && next.link

  return (
    <div className="case-study trama-cs wb-cs pv-cs">
      <section className="case-study__hero">
        <Reveal>
          <h1 className="case-study__title">Pura Vita: a produce brand people recognize from the stall to the feed</h1>
          <p className="case-study__tagline">
            Pura Vita produces and distributes fruits and vegetables that are sold at local markets in Costa Rica. I
            designed the brand from scratch and carried it into packaging, product labels, stickers, the market stall,
            social media and the website, so a small producer stands out and earns trust next to dozens of stalls
            selling the same produce.
          </p>
          <ul className="trama-cs__tags" aria-label="Disciplines">
            {['Brand Identity', 'Packaging', 'Labels', 'Illustration', 'Social Media', 'Art Direction'].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="trama-cs__meta">
            <div>
              <dt>Role</dt>
              <dd>Brand designer: identity, packaging, labels, illustration, social media and website</dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd>Pura Vita, a fruit and vegetable producer and distributor in Costa Rica</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>Logo system · color · stickers · packaging · labels · signage · social media · website</dd>
            </div>
            <div>
              <dt>Channels</dt>
              <dd>Local markets, social media and the website</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      <Reveal>
        <Fig
          name="banner"
          size="wide"
          eager
          alt="Two clear produce boxes on a blue background, one with cherry tomatoes and one with blueberries, each wrapped in a cream Pura Vita label."
        />
      </Reveal>

      <div className="trama-cs__layout">
        <nav className="trama-cs__toc" aria-label="On this page">
          <p className="case-study__section-label">On this page</p>
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={(e) => jumpTo(e, s.id)}>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="trama-cs__content">
          <section className="case-study__section" id="context" tabIndex={-1} aria-labelledby="context-label">
            <Reveal>
              <SectionHead id="context" title="Good produce, no brand" />
              <p className="case-study__section-text">
                Pura Vita grows and sells fresh fruits and vegetables at local markets. The produce was there; the
                brand was not. There was no logo, no labels and no common look for the stall, the boxes or social
                media.
              </p>
              <p className="trama-cs__goal">
                <strong>Goal:</strong> a brand that makes Pura Vita easy to spot at the market, makes its quality
                visible on every package and keeps the same face online.
              </p>
            </Reveal>
          </section>

          <section className="case-study__section" id="market" tabIndex={-1} aria-labelledby="market-label">
            <Reveal>
              <SectionHead id="market" title="Same produce, side by side" />
              <p className="case-study__section-text">
                At a Costa Rican farmers’ market, dozens of producers sell the same tomatoes, carrots and lemons a few
                meters apart. Shoppers decide fast, mostly on price and quality, and they do not take claims on
                faith.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="trama-cs__stats wb-cs__stats">
                {STATS.map((s) => (
                  <li key={s.label}>
                    <span className="trama-cs__stat-value">{s.value}</span>
                    <span className="trama-cs__stat-label">{s.label}</span>
                    <span className="wb-cs__source">{s.source}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section className="case-study__section" id="problem" tabIndex={-1} aria-labelledby="problem-label">
            <Reveal>
              <SectionHead id="problem" title="The problem I solved" />
              <div className="hilo-cs__roles">
                <div>
                  <h3>Problem</h3>
                  <p>
                    A small producer without a brand competes on price alone. Its stall looks like the next one, its
                    produce carries no name, and a claim like “organic” has nothing printed to back it up.
                  </p>
                </div>
                <div>
                  <h3>Approach</h3>
                  <p>
                    A brand system built for the places where people decide: the stall, the box, the label, the
                    sticker on the fruit and the phone. Each piece shows the name, the colors and the proof, so Pura
                    Vita is seen first and trusted faster.
                  </p>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="case-study__section" id="logo" tabIndex={-1} aria-labelledby="logo-label">
            <Reveal>
              <SectionHead id="logo" title="One mark, three versions" />
              <p className="case-study__section-text">
                The isotype is a burst of rounded petals, like a sprout or a splash of juice. It works with a stacked
                logo for crates, posters and square posts, and a horizontal logo for labels and signs. Soft, rounded
                letters keep the brand friendly and close, like the people at the stall.
              </p>
              <Fig name="logos-green" alt="Pura Vita logo system in deep green on cream: the stacked logo, the isotype and the horizontal logo." eager />
              <Pair>
                <Fig name="logos-cream" alt="The three logo versions in cream on deep green." />
                <Fig name="logos-lime" alt="The three logo versions in lime green on deep green." />
              </Pair>
            </Reveal>
            <Reveal>
              <Pair>
                <Video
                  src={logoLoop}
                  poster={logoLoopPoster}
                  label="Logo animation: the horizontal logo turns into the stacked logo, then the isotype, then back, in one continuous loop."
                  caption="Logo loop: three versions in one continuous motion, for posts and Stories."
                />
                <Fig name="post-crate" size="post" alt="A deep green produce crate printed with the stacked Pura Vita logo in cream, with tomatoes inside." />
              </Pair>
            </Reveal>
          </section>

          <section className="case-study__section" id="color" tabIndex={-1} aria-labelledby="color-label">
            <Reveal>
              <SectionHead id="color" title="Colors and stickers from the produce" />
              <p className="case-study__section-text">
                The palette is the market itself: nine colors taken from tomatoes, carrots, lemons, blueberries,
                flowers and leaves, over a warm cream. Each color has its own produce icon, and together they become a
                family of stickers for fruit, boxes, bags and posts.
              </p>
              <ul className="wb-cs__swatches" aria-label="Brand colors">
                {PALETTE.map(([hex, name]) => (
                  <li key={hex}>
                    <span className="wb-cs__chip" style={{ background: hex }} aria-hidden="true" />
                    <strong>{name}</strong>
                    <span>{hex}</span>
                  </li>
                ))}
              </ul>
              <Fig name="post-palette" size="post" alt="Nine color cards floating over a market stall, each with a produce icon and its hex code, from deep green with a carrot to cream with a lettuce leaf." />
            </Reveal>
            <Reveal>
              <Fig name="stickers-flat" size="board" alt="The full sticker family on deep green: Pura Vita heart and apple, wow, freshh and Juicy word stickers, and icons of produce, a boot, a fork and a flower." />
              <Fig name="stickers-glossy" size="slide" alt="Glossy die-cut vinyl versions of fifteen stickers on cream, from the Pura Vita apple to the carrot and the boot." />
              <Pair>
                <Video
                  src={stickersPop}
                  poster={stickersPopPoster}
                  label="Animated post: Pura Vita stickers pop onto a box of fresh vegetables one by one."
                  caption="Animated post: stickers pop onto a box of fresh produce."
                />
                <Fig name="post-lemon" size="post" alt="A lemon covered in Pura Vita stickers on a green gradient." />
              </Pair>
            </Reveal>
          </section>

          <section className="case-study__section" id="packaging" tabIndex={-1} aria-labelledby="packaging-label">
            <Reveal>
              <SectionHead id="packaging" title="Labels with the proof printed on them" />
              <p className="case-study__section-text">
                One label system for every product. The front label shows the logo, the product, “100% Organic | No
                Chemicals”, calories, weight and fat, with the fruit illustrated in the corners. The wrap label adds
                nutrition facts and a barcode, ready for print. Tomatoes and blueberries set the grid;
                new products follow it.
              </p>
              <Fig name="labels-board" alt="Front labels for blueberries and tomatoes: the Pura Vita logo, product name and 100% Organic, No Chemicals, 20 kcal, 450 g, 0.3 g fat, with illustrated fruit." />
              <Fig name="labels-wrap" size="wide" alt="Wrap labels for blueberries and tomatoes with an illustrated branch, the logo, product details, nutrition facts and a barcode." />
              <Pair>
                <Fig name="post-packs" size="post" alt="Clear boxes of cherry tomatoes and blueberries wrapped in Pura Vita labels on a blue background." />
                <Fig name="post-labels" size="post" alt="Hands holding the blueberry and tomato wrap labels in front of freshly picked beets." />
              </Pair>
            </Reveal>
          </section>

          <section className="case-study__section" id="stall" tabIndex={-1} aria-labelledby="stall-label">
            <Reveal>
              <SectionHead id="stall" title="The brand at the market" />
              <p className="case-study__section-text">
                At a market the people and the crates are the store. The isotype goes on uniforms, caps and aprons;
                the stacked logo goes on crates; and posters with the line “It is real food.” put the produce first,
                with nothing to hide.
              </p>
              <Pair>
                <Fig name="post-uniform" size="post" alt="A farmer carrying a crate of vegetables through a field, with the cream Pura Vita isotype on the back of his green shirt." />
                <Fig name="post-apron" size="post" alt="Hands holding ripe tomatoes in front of a cream apron embroidered with the deep green isotype." />
                <Fig name="post-cap" size="post" alt="A deep green cap with the cream isotype resting on freshly picked carrots and a mesh bag." />
                <Fig name="post-uniform-lime" size="post" alt="A farmer in the field with a lime green isotype on the back of his dark shirt." />
              </Pair>
              <Fig name="posters-fence" size="board" alt="Two posters on a garden fence: tomatoes with the isotype, and the line It is real food with a tomato branch." />
            </Reveal>
          </section>

          <section className="case-study__section" id="social" tabIndex={-1} aria-labelledby="social-label">
            <Reveal>
              <SectionHead id="social" title="The same stall, on the phone" />
              <p className="case-study__section-text">
                Social media uses the same pieces as the market: real photos of the produce and the people, the green
                boxes, the stickers and the logo loop. Stories show the produce, the people and the boxes.
              </p>
              <Pair three>
                <Fig name="phone-1" size="phone" alt="Instagram Story: a person in a green apron holding a basket of oranges and tomatoes." />
                <Fig name="phone-2" size="phone" alt="Instagram Story: stacked Pura Vita boxes in deep green with the logo." />
                <Fig name="phone-3" size="phone" alt="Instagram Story: hands sorting broccoli, carrots, potatoes and tomatoes." />
              </Pair>
              <Pair>
                <Fig name="story-lemon" size="story" alt="Story: a lemon covered in Pura Vita stickers on a bright gradient." />
                <Fig name="story-lemons" size="story" alt="Story: a pile of lemons, each with a small Pura Vita sticker." />
              </Pair>
              <Fig name="post-stories" size="post" alt="Three Pura Vita Stories on phones laid over a box of fresh vegetables." />
            </Reveal>
          </section>

          <section className="case-study__section" id="next" tabIndex={-1} aria-labelledby="next-label">
            <Reveal>
              <SectionHead id="next" title="Key decisions" />
            </Reveal>
            <ol className="trama-cs__decisions">
              {DECISIONS.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 0.03}>
                  <span className="trama-cs__decision-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.why}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal>
              <h3 className="wb-cs__h3">What I learned</h3>
              <ul className="trama-cs__checklist">
                {LEARNINGS.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h3 className="wb-cs__h3">Sources</h3>
              <ul className="wb-cs__sources">
                <li>El Financiero, farmers’ markets and producer groups in Costa Rica</li>
                <li>Perspectivas Rurales, Universidad Nacional de Costa Rica, farmers’ markets in Costa Rica</li>
                <li>Consejo Nacional de Sostenibilidad and Unimer, Estado de la Sostenibilidad en Costa Rica 2026</li>
              </ul>
            </Reveal>
          </section>
        </div>
      </div>

      <Reveal as="section" className="case-study__next">
        <p className="case-study__next-label">Next project</p>
        {nextHasPage ? (
          <Link to={next.link} className="case-study__next-link">
            <h3 className="case-study__next-title">{next.title}</h3>
            View case study
          </Link>
        ) : (
          <h3 className="case-study__next-title case-study__next-title--placeholder">More case studies coming soon</h3>
        )}
      </Reveal>
    </div>
  )
}
