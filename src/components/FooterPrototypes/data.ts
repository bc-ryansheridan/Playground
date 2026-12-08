// Link data for the merged-site footer proposal ("Commerce footer: merged site proposal", Round 4 mockups).
// BigCommerce is the trimmed 6-group set; Feedonomics keeps all of its groups.

export type Site = 'cm' | 'bc' | 'fdx'

export interface Group {
  h: string
  links: string[]
}

export interface Section {
  brand?: 'bc' | 'fdx'
  groups: Group[]
}

export const SITE_LABEL: Record<Site, string> = {
  cm: 'Commerce',
  bc: 'BigCommerce',
  fdx: 'Feedonomics',
}

export const BRAND_NAME = { bc: 'BigCommerce', fdx: 'Feedonomics' } as const
export const BRAND_TAG = { bc: 'The ecommerce platform', fdx: 'The product feed platform' } as const

export const BC_GROUPS: Group[] = [
  { h: 'Product', links: ['Features', 'Services', 'Enterprise Pricing', 'Request a Demo'] },
  {
    h: 'Solutions',
    links: [
      'Multi-Storefront',
      'Headless Commerce',
      'B2B',
      'Wholesale',
      'Omnichannel',
      'International',
      'Enterprise',
      'Small Business',
      'Migration',
    ],
  },
  {
    h: 'Industries',
    links: [
      'Fashion & Apparel',
      'Health & Beauty',
      'Food & Beverage',
      'Manufacturing',
      'Automotive',
      'CBD',
      'Home & Garden',
    ],
  },
  { h: 'Partners', links: ['Become a Partner', 'Find an Agency Partner', 'Find a Technology Partner'] },
  {
    h: 'Resources',
    links: [
      'Case Studies',
      'Ecommerce Blog',
      'Guides & White Papers',
      'Webinars',
      'Reports',
      'Events',
      'Developer Blog',
    ],
  },
  {
    h: 'Help center',
    links: [
      'Knowledge Base',
      'BigCommerce Community',
      'Contact Tech Support',
      'Developer Center',
      'API Documentation',
      'Theme Documentation',
    ],
  },
]

// What the Commerce homepage shows for BigCommerce (3 hub groups)
export const BC_HOME_GROUPS: Group[] = [
  { h: 'Product', links: ['Features', 'Services', 'Enterprise Pricing', 'Request a Demo', 'Apps & Integrations', 'Themes'] },
  { h: 'Solutions', links: ['Multi-Storefront', 'Headless Commerce', 'B2B', 'Enterprise'] },
  { h: 'Resources', links: ['Case Studies', 'Ecommerce Blog', 'Store Examples', 'Free Tools'] },
  { h: 'Help center', links: ['Knowledge Base', 'BigCommerce Community', 'Contact Tech Support'] },
]

export const FDX_GROUPS: Group[] = [
  {
    h: 'Support',
    links: [
      'Contact Us',
      'FeedSupport™',
      'FAQs',
      'Login',
      'Resources',
      'Company',
      '(844) 673-7305',
      'Mon – Fri: 8 AM – 5 PM PST',
    ],
  },
  {
    h: 'Product',
    links: [
      'Product Overview',
      'How It Works',
      'Platform Comparison',
      'Channel Integrations',
      'Platform Integrations',
      'Full Service',
    ],
  },
  {
    h: 'Capabilities',
    links: [
      'Marketplaces',
      'Advertising',
      'Agentic Commerce',
      'AI Data Enrichment',
      'Ecommerce Platform Sync',
      'Order Orchestration',
      'Instant Commerce',
      'Job Board Feeds',
    ],
  },
  {
    h: 'Who We Serve',
    links: [
      'Brands and Retailers',
      'Ecommerce Channels and Tech',
      'Vehicles and Automotive',
      'Auto Parts',
      'Jobs and Employment',
      'System Integrators',
      'B2B Manufacturers and Distributors',
      'Real Estate Marketing',
    ],
  },
]

export const FDX_HOME_GROUPS: Group[] = [
  { h: 'Product', links: ['Product Overview', 'How It Works', 'Full Service'] },
  { h: 'Capabilities', links: ['Marketplaces', 'Advertising', 'Agentic Commerce'] },
  { h: 'Support', links: ['Contact Us', 'FAQs', 'Login'] },
]

const COMPANY = ['About Us', 'Leaders', 'Careers', 'Press', 'Investor Relations', 'Contact Us', 'Platform Trust Center']

export const COMMERCE_GROUP: Record<'bc' | 'fdx', Group> = {
  bc: { h: 'Commerce', links: ['Feedonomics', ...COMPANY] },
  fdx: { h: 'Commerce', links: ['BigCommerce', ...COMPANY] },
}

export const COMPANY_LINKS = COMPANY

export const SECTIONS: Record<Site, Section[]> = {
  cm: [
    { brand: 'bc', groups: BC_HOME_GROUPS },
    { brand: 'fdx', groups: FDX_HOME_GROUPS },
  ],
  bc: [{ groups: [...BC_GROUPS, COMMERCE_GROUP.bc] }],
  fdx: [{ groups: [...FDX_GROUPS, COMMERCE_GROUP.fdx] }],
}

export const HEADLINE = 'Scale without limits'
export const STATEMENT_HEAD = 'Build it with BigCommerce. Get it found with Feedonomics.'
export const STATEMENT_BODY =
  'Commerce is the company behind BigCommerce, the ecommerce platform, and Feedonomics, the product feed platform.'

export const LEGAL = [
  'Master Services Agreement',
  'Site Map',
  'Website Terms of Use',
  'Privacy Policy',
  'Legal Archives',
  'Your Privacy Choices',
]
// Placeholder wording: Legal owns the final trademark line
export const TRADEMARK = 'BigCommerce and Feedonomics are trademarks of Commerce LLC.'
export const COOKIE = 'Cookie Settings'
export const COPYRIGHT = '© 2025 – 2026 Commerce LLC. All rights reserved.'

export const SOCIALS = ['Facebook', 'Instagram', 'LinkedIn', 'YouTube', 'X'] as const

// Footer CTA (prototype 2)
export const CTA: Record<Site, { primary: string; ghosts: string[] }> = {
  cm: { primary: 'Request a demo', ghosts: ['Explore BigCommerce', 'Explore Feedonomics'] },
  bc: { primary: 'Request a Demo', ghosts: ['Explore Feedonomics'] },
  fdx: { primary: 'Contact Us', ghosts: ['Explore BigCommerce'] },
}
