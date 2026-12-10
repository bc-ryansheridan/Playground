import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { buildDoc, type Variant } from './buildDoc'
import './FooterPrototype.css'

const OPTIONS: { v: Variant; label: string; to: string }[] = [
  { v: 1, label: 'Footer 1', to: '/prototypes/footer-1' },
  { v: 2, label: 'Footer 2', to: '/prototypes/footer-2' },
  { v: 3, label: 'Footer 3', to: '/prototypes/footer-3' },
  { v: 4, label: 'Footer 4', to: '/prototypes/footer-4' },
]

function FooterPrototype({ variant }: { variant: Variant }) {
  const doc = useMemo(() => buildDoc(variant), [variant])
  const frame = useRef<HTMLIFrameElement>(null)
  const [light, setLight] = useState(() => localStorage.getItem('footer-theme') === 'light')

  // The footer lives in an iframe: set its theme attribute so toggling never reloads it or resets the scroll
  const applyTheme = useCallback(() => {
    const el = frame.current?.contentDocument?.documentElement
    if (!el) return
    if (light) el.setAttribute('data-theme', 'light')
    else el.removeAttribute('data-theme')
  }, [light])

  useEffect(() => {
    applyTheme()
    localStorage.setItem('footer-theme', light ? 'light' : 'dark')
  }, [applyTheme, light])

  return (
    <div className="fp">
      <iframe ref={frame} onLoad={applyTheme} className="fp-frame" title={`Footer prototype ${variant}`} srcDoc={doc} />
      <nav className="fp-switch" aria-label="Footer options">
        <Link to="/" className="fp-home" aria-label="Back to all prototypes">
          ←
        </Link>
        {OPTIONS.map((o) => (
          <Link key={o.v} to={o.to} aria-current={o.v === variant ? 'page' : undefined}>
            {o.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="fp-theme"
        aria-pressed={light}
        onClick={() => setLight((v) => !v)}
        aria-label="Light mode"
      >
        <span className="fp-theme-label">Light mode</span>
        <span className="fp-theme-track" aria-hidden="true">
          <span className="fp-theme-thumb" />
        </span>
      </button>
    </div>
  )
}

export default FooterPrototype
