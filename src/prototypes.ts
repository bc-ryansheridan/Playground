// Add new components here: one entry per version. `latest` shows on the card grid, `earlier` is tucked under "Earlier versions".
export interface Prototype {
  name: string
  to: string
  note?: string
}

export interface Group {
  id: string
  title: string
  blurb: string
  latest: Prototype[]
  earlier?: Prototype[]
}

const nav = (n: string, to: string): Prototype => ({ name: `Navigation ${n}`, to })

export const GROUPS: Group[] = [
  {
    id: 'pricing',
    title: 'Pricing',
    blurb: 'BigCommerce plan cards, same content, cleaned up.',
    latest: [
      { name: 'Pricing 1', to: '/prototypes/pricing-1', note: 'Ledger, blue glow and blue top bar' },
      { name: 'Pricing 2', to: '/prototypes/pricing-2', note: 'Ledger, mono with a soft gray column' },
      { name: 'Pricing 3', to: '/prototypes/pricing-3', note: 'Ledger, mist surface' },
    ],
  },
  {
    id: 'footer',
    title: 'Footer',
    blurb: 'One footer for the consolidated Commerce site.',
    latest: [
      { name: 'Footer 1', to: '/prototypes/footer-1', note: 'Today’s component, links only' },
      { name: 'Footer 2', to: '/prototypes/footer-2', note: 'Dark card, a column per brand' },
      { name: 'Footer 3', to: '/prototypes/footer-3', note: 'Statement left, negative space' },
      { name: 'Footer 4', to: '/prototypes/footer-4', note: 'Footer 3, a container per brand' },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    blurb: 'Consolidated navigation with sub-brand switching.',
    latest: [
      { name: 'Navigation 12', to: '/prototypes/consolidated-navigation-12' },
      { name: 'Navigation 11', to: '/prototypes/consolidated-navigation-11' },
      { name: 'Navigation 10', to: '/prototypes/consolidated-navigation-10' },
    ],
    earlier: [
      nav('9', '/prototypes/consolidated-navigation-9'),
      nav('8B', '/prototypes/consolidated-navigation-8b'),
      nav('8A', '/prototypes/consolidated-navigation-8a'),
      nav('7', '/prototypes/consolidated-navigation-7'),
      nav('6', '/prototypes/sub-brand-navigation'),
      nav('5', '/prototypes/consolidated-navigation-5'),
      nav('4', '/prototypes/consolidated-navigation-4'),
      nav('3', '/prototypes/consolidated-navigation-3'),
      nav('2', '/prototypes/consolidated-navigation-2'),
      nav('1', '/prototypes/consolidated-navigation-1'),
    ],
  },
  {
    id: 'basics',
    title: 'Basics',
    blurb: 'Small building blocks.',
    latest: [{ name: 'Button', to: '/button', note: 'Click it to test' }],
  },
]
