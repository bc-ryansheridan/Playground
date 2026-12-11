// Content copied from the live BigCommerce pricing cards (commerce-web, ui-makeswift/pricing-plans/sample-plans).
export interface Plan {
  name: string
  description: string
  badge?: string
  monthly?: string // shown when paying monthly
  annual?: string // shown when paying annually. Missing = fixed price, ignores the toggle
  custom?: string // text price, e.g. "Custom pricing"
  note?: string // overrides the "per month" lines
  features: string[]
  cta: string
  details: string[] // supports [label](url)
}

const details = (locations: number, storefronts: number, each: number, extra: string[] = []) => [
  `Up to ${locations} inventory locations`,
  `Add up to ${storefronts} storefronts (+$${each} each)`,
  'Unlimited products and users',
  ...extra,
]

export const PLANS: Plan[] = [
  {
    name: 'Core',
    description: 'New businesses with up to $30K in annual sales.',
    monthly: '$39',
    annual: '$19.50',
    features: [
      'Up to $30K TTM GMV; plan auto-upgrades to Growth',
      'Zero fees with Embedded Payment Providers*',
      '24/7 chat & email support*',
    ],
    cta: 'Start free trial',
    details: details(4, 3, 30),
  },
  {
    name: 'Growth',
    description: 'Established businesses scaling toward $100K in annual sales.',
    monthly: '$105',
    annual: '$52.50',
    features: [
      'Up to $100K TTM GMV; plan auto-upgrades to Scale',
      'Zero fees with Embedded Payment Providers*',
      '24/7 live phone and chat, with express routing available',
    ],
    cta: 'Start free trial',
    details: details(5, 5, 50, ['Abandoned cart emails', 'Customer groups']),
  },
  {
    name: 'Scale',
    badge: 'Most Popular',
    description: 'Businesses scaling operations across channels, markets, or catalogs.',
    monthly: '$399',
    annual: '$199.50',
    features: [
      'Up to $33,333/month GMV; (0.9% on GMV above cap)',
      'Zero fees with Embedded Payment Providers*',
      '24/7 live phone and chat, with express routing or priority support available',
    ],
    cta: 'Start free trial',
    details: details(8, 8, 100, ['Abandoned cart emails', 'Customer groups', 'Advanced product filters', 'Google store reviews']),
  },
  {
    name: 'Performance',
    description: 'Enterprise operations that need custom integrations, SLAs, and strategic support.',
    custom: 'Custom pricing',
    note: 'starting at $1,499 per month, billed annually',
    features: [
      'Custom payment terms that fit your volume',
      'Dedicated Customer Success Manager',
      '24/7 live phone and chat, with priority support included',
    ],
    cta: 'Request a demo',
    details: [
      'Our most feature-rich plan includes powerful B2B capabilities, personalized payment rates, industry-leading omnichannel tools, API support, express routing, professional services, and more.',
      'Connect with an [Account Manager](https://www.bigcommerce.com/contact/) about a custom plan that drives your business forward.',
    ],
  },
]

export const COPY = {
  monthlyLabel: 'Pay Monthly',
  annualLabel: 'Pay Annually',
  monthlyNote: 'per month',
  annualNote: 'per month, billed annually',
  compare: 'Compare plans',
  promo: '*Promotional price applies to new customers only. Annual plan must be purchased by Dec 31, 2026 to qualify for discount.',
  gmv: 'Annual online sales are calculated on a trailing 12-month basis using BigCommerce’s GMV (gross order value minus 10%). You can find more information on GMV calculations and details in our [2026 plan and pricing updates](https://www.bigcommerce.com/).',
}

export const num = (p?: string) => {
  const v = parseFloat((p ?? '').replace(/[^0-9.]/g, ''))
  return Number.isFinite(v) ? v : undefined
}

export const bestSaving = (plans: Plan[]) =>
  Math.max(
    0,
    ...plans.map((p) => {
      const m = num(p.monthly)
      const a = num(p.annual)
      return m && a !== undefined && a < m ? Math.round((1 - a / m) * 100) : 0
    }),
  )

export const savingPct = (p: Plan) => {
  const m = num(p.monthly)
  const a = num(p.annual)
  return m && a !== undefined && a < m ? Math.round((1 - a / m) * 100) : 0
}
