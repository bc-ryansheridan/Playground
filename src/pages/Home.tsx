import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GROUPS, type Prototype } from '../prototypes'

function matches(p: Prototype, q: string) {
  return `${p.name} ${p.note ?? ''}`.toLowerCase().includes(q)
}

function Home() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const total = useMemo(() => GROUPS.reduce((n, g) => n + g.latest.length + (g.earlier?.length ?? 0), 0), [])

  const groups = GROUPS.map((g) => ({
    ...g,
    latest: g.latest.filter((p) => matches(p, q)),
    earlier: (g.earlier ?? []).filter((p) => matches(p, q)),
  })).filter((g) => g.latest.length + g.earlier.length > 0)

  return (
    <section className="section home">
      <div className="container">
        <div className="home-top">
          <div>
            <h1 className="home-title">Playground</h1>
            <p className="home-sub">
              {total} prototypes across {GROUPS.length} components
            </p>
          </div>
          <input
            className="home-search"
            type="search"
            placeholder="Search prototypes"
            aria-label="Search prototypes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <nav className="home-jump" aria-label="Components">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(g.id)?.scrollIntoView({ behavior: 'smooth' }) }}>
              {g.title}
            </a>
          ))}
        </nav>

        {groups.length === 0 && <p className="home-empty">Nothing matches “{query}”.</p>}

        {groups.map((g) => (
          <section key={g.id} id={g.id} className="home-group">
            <div className="home-group-head">
              <h2>{g.title}</h2>
              <p>{g.blurb}</p>
            </div>
            <div className="home-grid">
              {g.latest.map((p) => (
                <Link key={p.to} to={p.to} className="home-card">
                  <span className="home-card-name">{p.name}</span>
                  <span className="home-card-note">{p.note ?? 'Open prototype'}</span>
                  <span className="home-card-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            {g.earlier.length > 0 && (
              <details className="home-earlier" open={q.length > 0}>
                <summary>Earlier versions ({g.earlier.length})</summary>
                <div className="home-chips">
                  {g.earlier.map((p) => (
                    <Link key={p.to} to={p.to} className="home-chip">
                      {p.name.replace(`${g.title} `, '')}
                    </Link>
                  ))}
                </div>
              </details>
            )}
          </section>
        ))}
      </div>
    </section>
  )
}

export default Home
