import { Link } from 'react-router-dom'
import { GROUPS } from '../prototypes'

function Home() {
  return (
    <section className="home">
      <div className="container">
        <div className="home-cards">
          {GROUPS.map((g) => (
            <Link key={g.id} to={`/prototypes/${g.id}`} className="home-card">
              <span className="home-card-top">
                <span className="home-card-title">{g.title}</span>
                <span className="home-card-go" aria-hidden="true">→</span>
              </span>
              <span className="home-card-blurb">{g.blurb}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home
