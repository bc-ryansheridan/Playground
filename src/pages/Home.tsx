import { Link } from 'react-router-dom'

const PROJECTS = [
  { name: 'Footer 3: Bordered, negative space', to: '/prototypes/footer-3' },
  { name: 'Footer 2: Inverse card with CTA', to: '/prototypes/footer-2' },
  { name: 'Footer 1: Current component', to: '/prototypes/footer-1' },
  { name: 'Consolidated Navigation 12', to: '/prototypes/consolidated-navigation-12' },
  { name: 'Consolidated Navigation 11', to: '/prototypes/consolidated-navigation-11' },
  { name: 'Consolidated Navigation 10', to: '/prototypes/consolidated-navigation-10' },
  { name: 'Consolidated Navigation 9', to: '/prototypes/consolidated-navigation-9' },
  { name: 'Consolidated Navigation 8B', to: '/prototypes/consolidated-navigation-8b' },
  { name: 'Consolidated Navigation 8A', to: '/prototypes/consolidated-navigation-8a' },
  { name: 'Consolidated Navigation 7', to: '/prototypes/consolidated-navigation-7' },
  { name: 'Consolidated Navigation 6', to: '/prototypes/sub-brand-navigation' },
  { name: 'Consolidated Navigation 5', to: '/prototypes/consolidated-navigation-5' },
  { name: 'Consolidated Navigation 4', to: '/prototypes/consolidated-navigation-4' },
  { name: 'Consolidated Navigation 3', to: '/prototypes/consolidated-navigation-3' },
  { name: 'Consolidated Navigation 2', to: '/prototypes/consolidated-navigation-2' },
  { name: 'Consolidated Navigation 1', to: '/prototypes/consolidated-navigation-1' },
]

function Home() {
  return (
    <section className="section">
      <div className="container container-narrow">
        <nav className="menu" aria-label="Projects">
          {PROJECTS.map((p) => (
            <Link key={p.to} to={p.to} className="menu-link">
              <span>{p.name}</span>
              <span className="menu-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}

export default Home
