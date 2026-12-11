import { Link, Navigate, useParams } from 'react-router-dom'
import { GROUPS } from '../prototypes'

function CategoryPage() {
  const { id } = useParams()
  const g = GROUPS.find((x) => x.id === id)
  if (!g) return <Navigate to="/" replace />

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="crumbs-in">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{g.title}</span>
        </div>
      </nav>
      <section className="home">
        <div className="container">
          <header className="home-top">
            <h1 className="home-title">{g.title}</h1>
          </header>
          <p className="cat-blurb">{g.blurb}</p>
          <div className="home-cards home-cards-rows">
            {[...g.latest, ...(g.earlier ?? [])].map((p) => (
              <Link key={p.to} to={p.to} className="home-card">
                <span className="home-card-top">
                  <span className="home-card-title">{p.name}</span>
                  <span className="home-card-go" aria-hidden="true">→</span>
                </span>
                {p.note && <span className="home-card-blurb">{p.note}</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default CategoryPage
