import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { GROUPS, type Prototype } from '../prototypes'

function matches(p: Prototype, q: string) {
  return `${p.name} ${p.note ?? ''}`.toLowerCase().includes(q)
}

function Home() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()

  // running index so the entrance stagger continues down the page
  let n = 0
  const idx = (i: number) => ({ '--i': i }) as CSSProperties

  const groups = GROUPS.map((g) => ({
    ...g,
    latest: g.latest.filter((p) => matches(p, q)),
    earlier: (g.earlier ?? []).filter((p) => matches(p, q)),
  })).filter((g) => g.latest.length + g.earlier.length > 0)

  return (
    <section className="section home">
      <div className="container">
        <header className="home-top">
          <h1 className="home-title">Playground</h1>
          <input
            className="home-search"
            type="search"
            placeholder="Search"
            aria-label="Search prototypes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </header>

        {groups.length === 0 && <p className="home-empty">Nothing matches “{query}”.</p>}

        {groups.map((g) => (
          <section key={g.id} className="home-group">
            <h2 className="home-label">{g.title}</h2>
            <div className="home-rows">
              {g.latest.map((p) => (
                <Link key={p.to} to={p.to} className="home-row" style={idx(n++)}>
                  <span className="home-name">{p.name}</span>
                  {p.note && <span className="home-note">{p.note}</span>}
                  <span className="home-go" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                </Link>
              ))}
              {g.earlier.length > 0 && (
                <details className="home-earlier" open={q.length > 0}>
                  <summary className="home-row" style={idx(n++)}>
                    <span className="home-name">Earlier versions</span>
                    <span className="home-note">{g.earlier.length}</span>
                    <span className="home-go" aria-hidden="true">
                      <svg className="home-chev" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </summary>
                  <div className="home-chips">
                    {g.earlier.map((p, j) => (
                      <Link key={p.to} to={p.to} style={{ '--j': j } as CSSProperties}>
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
