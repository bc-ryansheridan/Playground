import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GROUPS } from '../prototypes'

const svg = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const ICONS: Record<string, React.ReactNode> = {
  home: svg('M2.5 7.5 8 3l5.5 4.5M4 6.5V13h8V6.5'),
  pricing: svg('M2 4.5h12v7H2zM2 7h12'),
  footer: svg('M2.5 2.5h11v11h-11zM2.5 10.5h11'),
  navigation: svg('M2.5 2.5h11v11h-11zM2.5 5.5h11'),
}

// Global nav: logo left, hamburger right. A full bar on home and category pages,
// a small floating button on prototype pages so their own bars stay untouched.
function SiteNav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const floating =
    pathname.startsWith('/prototypes/') && !GROUPS.some((g) => pathname === `/prototypes/${g.id}`)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onDown)
    }
  }, [open])

  return (
    <nav ref={root} className={floating ? 'sn sn-float' : 'sn'} aria-label="Playground">
      <div className="sn-bar">
        {!floating && (
          <Link to="/" className="sn-logo">
            Playground
          </Link>
        )}
        <button
          type="button"
          className="sn-btn"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span className="sn-icon" aria-hidden="true" />
        </button>
      </div>
      {open && (
        <div className="sn-menu">
          <p className="sn-label">Projects</p>
          <Link to="/" aria-current={pathname === '/' ? 'page' : undefined}>
            <span className="sn-tile">{ICONS.home}</span>
            <span>
              <span className="sn-name">Home</span>
              <span className="sn-sub">All projects</span>
            </span>
          </Link>
          {GROUPS.map((g) => {
            const n = g.latest.length + (g.earlier?.length ?? 0)
            return (
              <Link
                key={g.id}
                to={`/prototypes/${g.id}`}
                aria-current={pathname === `/prototypes/${g.id}` ? 'page' : undefined}
              >
                <span className="sn-tile">{ICONS[g.id]}</span>
                <span>
                  <span className="sn-name">{g.title}</span>
                  <span className="sn-sub">{n === 1 ? '1 version' : `${n} versions`}</span>
                </span>
              </Link>
            )
          })}
        </div>
      )}
    </nav>
  )
}

export default SiteNav
