import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import portrait from '../assets/portrait-blur.webp'
import { deskProjects } from '../data/projects'
import { contentPieces, shownBrands as brands } from '../data/content'
import Speaker from './Speaker'
import Preview from './Preview'
import ProjectStack from './ProjectStack'
import { dockStore, markFirstPaint, openProjectFrom, rememberFile, restoreCaseFrom, setRouteOrigin, useDock } from './WindowShell'
import './desk.css'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/mariela-cascante-fallas-aba957208'
export const GITHUB_URL = 'https://github.com/marielacascantefallas'
export const BEHANCE_URL = 'https://www.behance.net/mariellacascante'
// Full portfolio as a PDF (web version, about 10 MB), served from public/.
export const PDF_URL = '/portfolio-mariela-cascante.pdf'

// Dark from 6 p.m. to 6 a.m. in the visitor's own time zone. index.html sets
// it before the first paint; this keeps it right if the page stays open.
const themeForNow = () => {
  const h = new Date().getHours()
  return h >= 18 || h < 6 ? 'dark' : 'light'
}
function useAutoTheme() {
  useEffect(() => {
    const apply = () => document.documentElement.setAttribute('data-theme', themeForNow())
    apply()
    const id = setInterval(apply, 60 * 1000)
    return () => clearInterval(id)
  }, [])
}

function DeskFile({ project, selected, onOpen }) {
  const navigate = useNavigate()
  const imgRef = useRef(null)
  // The file reports where it sits, so a case study can shrink back into it.
  useLayoutEffect(() => {
    const save = () => rememberFile(project.slug, imgRef.current)
    save()
    window.addEventListener('resize', save)
    return () => window.removeEventListener('resize', save)
  }, [project.slug])
  const openCase = () => {
    openProjectFrom(project, imgRef.current, '/')
    navigate(project.link)
  }
  const open = (e) => {
    e.preventDefault()
    if (selected) {
      openCase()
      return
    }
    onOpen(project, e.currentTarget)
  }
  return (
    <li className={`file${selected ? ' is-selected' : ''}`}>
      <a
        href={project.link}
        onClick={open}
        onDoubleClick={openCase}
        aria-haspopup="dialog"
        aria-label={`${project.name}, open preview`}
      >
        <img ref={imgRef} data-file={project.slug} src={project.cover} alt="" width="264" height="184" loading="eager" decoding="async" />
        <span className="file__name">{project.name}</span>
      </a>
    </li>
  )
}

// A fan of real posts in the middle of the desk opens the Content Strategy window.
const FAN = [3, 11, 0, 12, 5].map((i) => contentPieces[i]).filter(Boolean)

function ContentFan() {
  const count = brands.length
  return (
    <Link
      to="/content"
      className="fan"
      data-origin="content"
      aria-label={`Open Content Strategy, social media and campaigns for ${count === 1 ? 'one brand' : `${count} brands`}`}
    >
      <span className="fan__cards" aria-hidden="true">
        {FAN.map((p, i) => (
          <img key={p.thumb} src={p.thumb} alt="" width="104" height="130" style={{ '--i': i - 2 }} />
        ))}
      </span>
      <span className="fan__label glass">
        <strong>Content Strategy</strong>
        <small>Social media and campaigns</small>
      </span>
    </Link>
  )
}

// Minimized windows wait here, like the macOS dock. A click grows the window
// back out of its slot.
function Dock({ onRestorePreview }) {
  const items = useDock()
  const navigate = useNavigate()
  const location = useLocation()
  if (!items.length) return null
  const restore = (item, el) => {
    const rect = el.getBoundingClientRect()
    dockStore.remove(item.key)
    if (item.preview) {
      if (location.pathname === '/') onRestorePreview(item.preview, rect)
      else navigate('/', { state: { preview: item.preview, from: { left: rect.left, top: rect.top, width: rect.width, height: rect.height } } })
      return
    }
    if (item.slug) restoreCaseFrom(item.slug, rect, item.from)
    else setRouteOrigin(rect)
    navigate(item.path)
  }
  return (
    <nav className="dock glass" aria-label="Minimized windows">
      <ul>
        {items.map((item) => (
          <li key={item.key}>
            <button type="button" data-dock={item.key} onClick={(e) => restore(item, e.currentTarget)}>
              {item.cover ? <img src={item.cover} alt="" width="48" height="36" /> : <span className="dock__glyph" aria-hidden="true" />}
              <span className="dock__label">{item.title}</span>
              <span className="sr-only">, restore window</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Desk({ children, page = false, home = false }) {
  useAutoTheme()
  const location = useLocation()
  const [opened, setOpened] = useState(null)
  // A preview belongs to the visit of the page it was opened on.
  // A preview restored from the dock on another page arrives in the
  // navigation state; it shows until it is closed.
  const [dismissedKey, setDismissedKey] = useState(null)
  const fromDock = location.state?.preview && location.key !== dismissedKey ? location.state : null
  const dockPreview = fromDock && {
    project: deskProjects.find((p) => p.slug === fromDock.preview),
    origin: fromDock.from,
    key: location.key,
  }
  const preview = opened && opened.key === location.key ? opened : dockPreview?.project ? dockPreview : null
  // The phone menu also closes itself when the page changes.
  const [menuAt, setMenuAt] = useState(null)
  const menuOpen = menuAt === location.pathname
  const burgerRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setMenuAt(null)
        burgerRef.current?.focus()
      }
    }
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target) && !burgerRef.current?.contains(e.target)) setMenuAt(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [menuOpen])

  useEffect(() => {
    markFirstPaint()
  }, [])

  const openPreviewFrom = (slug, rect) => {
    const project = deskProjects.find((p) => p.slug === slug)
    if (project) setOpened({ project, origin: rect, key: location.key })
  }

  const left = deskProjects.slice(0, 5)
  const right = deskProjects.slice(5)

  const renderFiles = (list) =>
    list.map((p) => (
      <DeskFile
        key={p.slug}
        project={p}
        selected={preview?.project.slug === p.slug}
        onOpen={(proj, el) => {
          setDismissedKey(location.key)
          setOpened({ project: proj, origin: el, key: location.key })
        }}
      />
    ))

  const Who = home ? 'h1' : 'p'

  return (
    <div className={`desk${page ? ' desk--page' : ''}${home ? ' desk--home' : ''}${children ? ' has-window' : ''}`}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <img className="desk__portrait" src={portrait} alt="" width="600" height="600" fetchPriority="high" />

      <header className="desk__top">
        <Link to="/" className="pill glass desk__role" aria-label="Designer, home">
          Designer
        </Link>
        <button
          ref={burgerRef}
          type="button"
          className="pill glass desk__burger"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuAt(menuOpen ? null : location.pathname)}
        >
          <span className="burger" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="sr-only">Menu</span>
        </button>
        <div id="site-menu" ref={menuRef} className={`desk__menu${menuOpen ? ' is-open' : ''}`}>
          <Speaker />
          <nav aria-label="Main">
            <ul className="desk__nav">
              {[
                ['work', 'Work'],
                ['about', 'About'],
                ['contact', 'Contact'],
              ].map(([to, label]) => (
                <li key={to}>
                  <NavLink to={`/${to}`} className="pill glass" data-origin={to} end>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="desk__menu-links">
            <li>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer me">
                GitHub
              </a>
            </li>
            <li>
              <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer me">
                Behance
              </a>
            </li>
            <li>
              <a href={PDF_URL} download="Mariela-Cascante-Portfolio.pdf">
                Portfolio PDF<span className="sr-only"> (download, 10 MB)</span>
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main id="content" tabIndex={-1} className="desk__content">
        {!page && !children && (
          <nav className="desk__files" aria-label="Projects">
            <ul className="desk__group desk__group--left">{renderFiles(left)}</ul>
            <ul className="desk__group desk__group--right">{renderFiles(right)}</ul>
          </nav>
        )}
        {!page && (!children || location.pathname === '/content') && <ContentFan />}
        {home && (
          <section className="phone-stack" aria-labelledby="phone-title">
            <h1 id="phone-title" className="sr-only">
              Mariela Cascante, Graphic, UX/UI and Product Designer in Costa Rica
            </h1>
            <ProjectStack list={deskProjects} label="Projects" />
          </section>
        )}
        {children}
      </main>

      {preview && (
        <Preview
          project={preview.project}
          origin={preview.origin}
          onClose={() => {
            setOpened(null)
            setDismissedKey(location.key)
            preview.origin?.focus?.()
          }}
          onMinimized={() => {
            setOpened(null)
            setDismissedKey(location.key)
          }}
        />
      )}

      <Dock onRestorePreview={openPreviewFrom} />

      <footer className="desk__foot">
        {/* Her name stays for search and screen readers; the bubble is gone. */}
        <div className="desk__foot-start">
          <Who className="sr-only">Mariela Cascante, Graphic, UX/UI and Product Designer in Costa Rica</Who>
        </div>
        <ul className="glass glass--dark desk__links">
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer me">
              GitHub
            </a>
          </li>
          <li>
            <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer me">
              Behance
            </a>
          </li>
          <li>
            <a href={PDF_URL} download="Mariela-Cascante-Portfolio.pdf">
              Portfolio PDF<span className="sr-only"> (download, 10 MB)</span>
            </a>
          </li>
        </ul>
      </footer>
    </div>
  )
}
