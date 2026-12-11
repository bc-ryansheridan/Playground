import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GROUPS, type Prototype } from '../prototypes'

function matches(p: Prototype, q: string) {
  return `${p.name} ${p.note ?? ''}`.toLowerCase().includes(q)
}

function Home() {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const q = query.trim().toLowerCase()

  // "/" jumps to search from anywhere on the page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && t.tagName !== 'INPUT') {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const groups = GROUPS.map((g) => ({
    ...g,
    latest: g.latest.filter((p) => matches(p, q)),
    earlier: (g.earlier ?? []).filter((p) => matches(p, q)),
  })).filter((g) => g.latest.length + g.earlier.length > 0)

  const first = groups[0]?.latest[0] ?? groups[0]?.earlier[0]

  return (
    <section className="home">
      <div className="container">
        <header className="home-top">
          <h1 className="home-title">Playground</h1>
          <div className="home-find">
            <input
              ref={input}
              className="home-search"
              type="search"
              placeholder="Search"
              aria-label="Search prototypes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && q && first) navigate(first.to)
                if (e.key === 'Escape') {
                  setQuery('')
                  input.current?.blur()
                }
              }}
            />
            {!query && <kbd className="home-kbd">/</kbd>}
          </div>
        </header>

        {groups.length === 0 && <p className="home-empty">Nothing matches “{query}”.</p>}

        {groups.map((g) => (
          <section key={g.id} className="home-group">
            <h2 className="home-label">
              {g.title}
              <span className="home-count">{g.latest.length + g.earlier.length}</span>
            </h2>
            <div className="home-rows">
              {g.latest.map((p) => (
                <Link key={p.to} to={p.to} className="home-row">
                  <span className="home-name">{p.name}</span>
                  {p.note && <span className="home-note">{p.note}</span>}
                  <span className="home-go" aria-hidden="true">→</span>
                </Link>
              ))}
              {g.earlier.length > 0 && (
                <details className="home-earlier" open={q.length > 0}>
                  <summary className="home-row">
                    <span className="home-name">Earlier versions</span>
                    <span className="home-note">{g.earlier.length}</span>
                    <span className="home-go home-chev" aria-hidden="true">+</span>
                  </summary>
                  <div className="home-chips">
                    {g.earlier.map((p) => (
                      <Link key={p.to} to={p.to}>
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}

export default Home
