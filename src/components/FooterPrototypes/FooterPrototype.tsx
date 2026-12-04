import { useMemo } from 'react'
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

  return (
    <div className="fp">
      <iframe className="fp-frame" title={`Footer prototype ${variant}`} srcDoc={doc} />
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
    </div>
  )
}

export default FooterPrototype
