import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Browser tab title by area, so tabs don't all read "playground".
const AREAS: [prefix: string, title: string][] = [
  ['/prototypes/sub-brand-navigation', 'Navigation'],
  ['/prototypes/consolidated-navigation', 'Navigation'],
  ['/prototypes/footer', 'Footer'],
  ['/prototypes/pricing', 'Pricing'],
  ['/prototypes/navigation', 'Navigation'],
  ['/button', 'Button'],
]

export default function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = AREAS.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? 'Playground'
  }, [pathname])
  return null
}
