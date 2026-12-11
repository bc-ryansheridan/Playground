import commerceLogo from './logos/commerceLogo.svg?raw'
import bcLogo from './logos/bcLogo.svg?raw'
import fdxLogo from './logos/fdxLogo.svg?raw'
import {
  BC_HOME_GROUPS,
  BRAND_NAME,
  COMPANY_LINKS,
  COOKIE,
  COPYRIGHT,
  CTA,
  FDX_HOME_GROUPS,
  HEADLINE,
  LEGAL,
  SECTIONS,
  SITE_LABEL,
  SOCIALS,
  STATEMENT_HEAD,
  TRADEMARK,
  type Group,
  type Site,
} from './data'

export type Variant = 1 | 2 | 3 | 4

// One consolidated site, one footer: only the merged (Commerce) version is shown
const SITES: Site[] = ['cm']

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Logos on a dark surface: wordmarks go white, brand colour marks stay
const LOGO: Record<Site, string> = {
  cm: commerceLogo.replace(/#170245/g, '#ffffff'),
  bc: bcLogo.replace(/#121118/g, '#ffffff'),
  fdx: `<span class="inv">${fdxLogo}</span>`,
}
const ICON: Record<(typeof SOCIALS)[number], string> = {
  Facebook:
    '<path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.25-1.5 1.55-1.5h1.65V3.44C16.4 3.4 15.4 3.3 14.3 3.3c-2.4 0-4 1.45-4 4.1v2.4H7.6V13h2.7v8h3.2z"/>',
  Instagram:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.1"/>',
  LinkedIn:
    '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.55 4.77 5.87V21h-4v-5.1c0-1.22-.02-2.78-1.8-2.78-1.8 0-2.07 1.3-2.07 2.69V21h-4V9.75z"/>',
  YouTube:
    '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8zM10 15V9l5.2 3L10 15z"/>',
  X: '<path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3zm-1.08 16.2h1.7L7.4 4.7H5.57l11.1 14.5z"/>',
}

const CHEV =
  '<svg class="chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const links = (g: Group) => g.links.map((l) => `<li><a href="#">${esc(l)}</a></li>`).join('')

const socialRound = () =>
  `<ul class="soc">${SOCIALS.map(
    (s) => `<li><a href="#" aria-label="${s}"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[s]}</svg></a></li>`,
  ).join('')}</ul>`

const legalLinks = () =>
  [...LEGAL.map((l) => `<a href="#">${esc(l)}</a>`), `<button type="button">${esc(COOKIE)}</button>`].join('')

/* ---------- Prototype 1: today's component ---------- */
function f1(site: Site) {
  // Today's component is links only: one grid of groups, 4 across, rows wrap. On the Commerce homepage the brand name prefixes each heading.
  const groups: Group[] = SECTIONS[site].flatMap((s) =>
    s.groups.map((g) => (s.brand ? { ...g, h: `${BRAND_NAME[s.brand]} ${g.h}` } : g)),
  )
  if (site === 'cm') groups.push({ h: 'Commerce', links: COMPANY_LINKS })
  return `<footer class="f1"><div class="wrap">
<nav class="f1-grid" aria-label="Footer links">${groups
    .map(
      (g) => `<details class="f1-g"><summary><h2>${esc(g.h)}</h2>${CHEV}</summary><ul>${links(g)}</ul></details>`,
    )
    .join('')}</nav>
<div class="f1-bottom">
<a class="f1-logo" href="#" aria-label="${SITE_LABEL[site]} home">${LOGO[site]}</a>
<div class="f1-right">
<ul class="f1-social">${SOCIALS.map((s) => `<li><a href="#">${s}</a></li>`).join('')}</ul>
<p class="f1-legal">${esc(COPYRIGHT)} | ${LEGAL.map((l) => `<a href="#">${esc(l)}</a>`).join(' | ')} | <button type="button">${esc(COOKIE)}</button></p>
<p class="tm">${esc(TRADEMARK)}</p>
</div></div></div></footer>`
}

/* ---------- Prototype 2: one grey card, statement and CTA on top, links lower left, social line lower right ---------- */
function f2(site: Site) {
  const cta = CTA[site]
  const ul = (items: string[]) => `<ul>${items.map((l) => `<li><a href="#">${esc(l)}</a></li>`).join('')}</ul>`
  // Same order of content types in both brand columns: overview, product, pricing, get started, offering, solutions, resources, support
  // (Feedonomics has no pricing page in the source doc, so "Pricing" there is a placeholder to confirm)
  const bc = [
    'Overview',
    'Features',
    'Enterprise Pricing',
    'Request a Demo',
    'Apps & Integrations',
    'Themes',
    'Multi-Storefront',
    'Headless Commerce',
    'B2B',
    'Case Studies',
    'Store Examples',
    'Free Tools',
    'Knowledge Base',
    'Contact Tech Support',
  ]
  const fdx = ['Overview', 'How It Works', 'Pricing', 'Full Service', 'Marketplaces', 'Advertising', 'Agentic Commerce', 'FAQs', 'Contact Us', 'Login']
  const col = (h: string, items: string[]) => `<div class="f2-col"><h3>${esc(h)}</h3>${ul(items)}</div>`
  return `<footer class="f2"><div class="f2-wrap">
<div class="f2-top"><div class="f2-hg f2-col"><h2 class="f2-head"><span>${esc(HEADLINE)}</span></h2><p class="f2-sub">${esc(STATEMENT_HEAD)}</p></div><a class="btn" href="#">${esc(cta.primary)}</a></div>
<div class="f2-card">
<div class="f2-main"><div class="f2-links">${col('Company', COMPANY_LINKS)}${col('BigCommerce', bc)}${col('Feedonomics', fdx)}</div><div class="f2-touch"><p>Stay in touch</p>${socialRound()}</div></div>
</div>
<div class="f2-below"><a class="f2-logo" href="#" aria-label="Commerce home">${LOGO.cm}</a><p class="f2-legal"><span>${esc(COPYRIGHT)}</span>${legalLinks()}<span class="tm">${esc(TRADEMARK)}</span></p></div>
</div></footer>`
}

/* ---------- Prototype 3: organised by topic, not by brand ---------- */
function ft(site: Site) {
  // One row of topics under the Commerce statement; brands only show up in link names.
  const bc = (h: string) => BC_HOME_GROUPS.find((g) => g.h === h)!.links
  const fdx = (h: string) => FDX_HOME_GROUPS.find((g) => g.h === h)!.links.filter((l) => l !== 'Product Overview')
  const topics: { h: string; links: string[]; sub?: { h: string; links: string[] }[] }[] = [
    { h: 'Company', links: COMPANY_LINKS.map((l) => (l === 'Contact Us' ? 'Contact Commerce' : l)) },
    { h: 'Build', links: bc('Product').flatMap((l) => (l === 'Features' ? [l, 'BigCommerce Pricing'] : [l])) },
    { h: 'Solutions', links: ['BigCommerce Overview', 'Feedonomics Overview', ...bc('Solutions')] },
    { h: 'Get found', links: [...fdx('Product'), ...fdx('Capabilities')].flatMap((l, i) => (i === 1 ? [l, 'Feedonomics Pricing'] : [l])) },
    {
      h: 'Resources',
      links: bc('Resources'),
      sub: [
        { h: 'BigCommerce', links: [...bc('Help center'), 'Log in to BigCommerce'] },
        { h: 'Feedonomics', links: fdx('Support').filter((l) => l !== 'Contact Us').map((l) => (l === 'Login' ? 'Log in to Feedonomics' : l)) },
      ],
    },
  ]
  const supBC = bc('Help center').concat('Log in to BigCommerce')
  const supFDX = fdx('Support').filter((l) => l !== 'Contact Us').map((l) => (l === 'Login' ? 'Log in to Feedonomics' : l))
  topics[4].sub = undefined
  const supportRow =
    `<div class="ft-support"><h3>Support</h3><div class="ft-sg f3-col"><h4 class="ft-sub">BigCommerce</h4><ul>${links({ h: '', links: supBC })}</ul></div><div class="ft-sg f3-col"><h4 class="ft-sub">Feedonomics</h4><ul>${links({ h: '', links: supFDX })}</ul></div></div>`
  return `<footer class="ft"><div class="wrap">
<div class="ft-top">
<div class="ft-hg"><h2 class="ft-head"><span>${esc(HEADLINE)}</span></h2><p class="ft-lede">${esc(STATEMENT_HEAD)}</p></div>
<div class="ft-side"><a class="btn" href="#">${esc(CTA[site].primary)}</a></div>
</div>
<div class="ft-grid">${topics
    .map(
      (t) => `<div class="ft-col f3-col"><h3>${esc(t.h)}</h3>${t.links.length ? `<ul>${links({ h: t.h, links: t.links })}</ul>` : ''}${(t.sub ?? []).map((g) => `<h4 class="ft-sub">${esc(g.h)}</h4><ul>${links(g)}</ul>`).join('')}</div>`,
    )
    .join('')}</div>${supportRow}
<div class="ft-strip"><div class="ft-id"><a class="ft-logo" href="#" aria-label="Commerce home">${LOGO.cm}</a>${socialRound()}</div><p class="f3-legal"><span>${esc(COPYRIGHT)}</span>${legalLinks()}<span class="tm">${esc(TRADEMARK)}</span></p></div>
</div></footer>`
}

/* ---------- Prototype 4 base (ledger): bordered container, statement left, lots of negative space ---------- */
const TAGLINE_4 = 'Build it with BigCommerce. Get it found with Feedonomics.'
function f3(site: Site, cards = false) {
  // Footer 4: a container per brand. Each brand heading carries a short descriptor, group labels are h4s under it.
  const col = (g: Group) => `<div class="f3-col">${g.h ? `<h4>${esc(g.h)}</h4>` : ''}<ul>${links(g)}</ul></div>`
  const stack = (gs: Group[]) => `<div class="f3-stack">${gs.map(col).join('')}</div>`
  const DESC = {
    cm: 'The parent company of BigCommerce, the ecommerce platform, and Feedonomics, the product feed management platform.',
    bc: 'Ecommerce platform',
    fdx: 'Product feed management platform',
  }
  // Brand-specific labels and the added pricing / log in links (Footer 1 keeps today's data)
  const tune = (brand: 'bc' | 'fdx', gs: Group[]): Group[] =>
    gs.map((g) => {
      if (brand === 'bc' && g.h === 'Product')
        return { ...g, links: ['Overview', 'Features', 'Pricing', 'Enterprise Pricing', 'Services', 'Apps & Integrations', 'Themes', 'Request a Demo'] }
      if (brand === 'bc' && g.h === 'Help center') return { ...g, links: [...g.links, 'Log in to BigCommerce'] }
      if (brand === 'fdx' && g.h === 'Product') return { ...g, links: ['Overview', 'How It Works', 'Full Service', 'Pricing'] }
      if (brand === 'fdx' && g.h === 'Support') return { ...g, links: ['Contact Feedonomics', 'FAQs', 'Log in to Feedonomics'] }
      return g
    })
  const sec = (label: string, desc: string, stacks: Group[][]) =>
    `<div class="f3-sec f3-card" style="--n:${stacks.length}"><h3 class="f3-brand">${esc(label)}</h3><p class="f3-desc">${esc(desc)}</p><div class="f3-cols">${stacks.map(stack).join('')}</div></div>`
  const parts: string[] = []
  if (site === 'cm') {
    const company = COMPANY_LINKS.map((l) => (l === 'Contact Us' ? 'Contact Commerce' : l))
    parts.push(sec('Commerce', DESC.cm, [[{ h: '', links: company }]]))
  }
  for (const s of SECTIONS[site]) {
    if (!s.brand) continue
    parts.push(sec(BRAND_NAME[s.brand], DESC[s.brand], tune(s.brand, s.groups).map((g) => [g])))
  }
  const rows = parts.join('')
  const company = ''
  return `<footer class="f3${cards ? ' f4' : ''}"><div class="wrap">
<div class="f3-top">
<div class="f3-hg"><h2 class="f3-head"><span>${esc(HEADLINE)}</span></h2><p class="f3-sub">${esc(TAGLINE_4)}</p></div>
<div class="f3-side"><a class="btn" href="#">${esc(CTA[site].primary)}</a></div>
</div>
<div class="f3-rows">${company}${rows}</div>
<div class="f3-strip"><div class="f3-id"><a class="f3-logo" href="#" aria-label="Commerce home">${LOGO.cm}</a>${socialRound()}</div><p class="f3-legal"><span>${esc(COPYRIGHT)}</span>${legalLinks()}<span class="tm">${esc(TRADEMARK)}</span></p></div>
</div></footer>`
}

const RENDER: Record<Variant, (s: Site) => string> = { 1: f1, 2: f2, 3: ft, 4: (s) => f3(s, true) }

const BASE_CSS = `
:root{--t2:#344054;--g300:#d0d5dd;--g500:#8a94a7;--g600:#667085;--g800:#344054;--g900:#161c26;--line:#262d3a}
*{box-sizing:border-box;margin:0}
html,body{min-height:100%}
body{font-family:'Host Grotesk',system-ui,sans-serif;color:#fff;background:#000;-webkit-font-smoothing:antialiased;display:flex;flex-direction:column;min-height:100vh}
a{color:inherit;text-decoration:none}
ul{list-style:none;padding:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid #5492f7;outline-offset:2px}
.wrap{width:min(1140px,100%);margin:0 auto;padding:0 24px}
@media(min-width:1188px){.wrap{padding:0}}
.page{flex:1;display:flex;align-items:flex-start;justify-content:center;min-height:360px;color:var(--g600);font-size:14px;background:#fff;border-bottom:1px solid #e4e7ec}
.page-notes{width:min(1140px,100%);padding:80px 24px 48px;color:#161c26;font-size:16px;line-height:1.5;align-self:flex-start}
.page-notes h2{font-size:20px;font-weight:500;margin-bottom:12px}
.page-notes ul{list-style:disc;padding-left:22px}
.page-notes li{margin-bottom:6px;max-width:70ch}
.note{margin:0;padding:10px 24px;background:#fff;color:#161c26;font-size:12px;line-height:1.4;text-align:center;border-bottom:1px solid #e4e7ec}
body.dark .page{background:#000;border-bottom:0;color:var(--g800)}
.inv svg{filter:brightness(0) invert(1)}
.inv{display:inline-flex}
svg{display:block}
.site[hidden]{display:none}
.soc{display:flex;gap:8px}
.soc a{display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:10px;background:#fff;color:#000;transition:background-color .3s var(--ease)}
.soc a:hover{background:var(--g300)}
.btn{display:inline-flex;align-items:center;height:47px;padding:0 22px;background:#fff;color:#000;font-size:16px;border-radius:2px;white-space:nowrap}
.btn:hover{background:var(--g300)}
.btn:active{background:#e4e7ec}
:root{--ease:cubic-bezier(.165,.84,.44,1);--ease-out:cubic-bezier(.16,1,.3,1);--ease-soft:cubic-bezier(.24,.64,.32,1)}
.f2-col ul a,.f3-col ul a{display:inline-block;white-space:nowrap;font-size:14px;line-height:1.4;color:var(--g300);font-weight:400;transition:transform .55s var(--ease-out),font-weight .4s var(--ease),color .3s var(--ease),opacity .35s var(--ease-soft) .1s}
.f2-col ul a::after,.f3-col ul a::after{content:"\\2192";display:inline-block;margin-left:.45em;opacity:0;filter:blur(2px);transform:translateX(-30%);transition:opacity .4s var(--ease-soft),filter .4s var(--ease-soft),transform .6s var(--ease-out)}
.f2-col ul a:hover,.f2-col ul a:focus-visible,.f3-col ul a:hover,.f3-col ul a:focus-visible{font-weight:500;transform:translateX(4px);color:#fff;opacity:1;transition:transform .55s var(--ease-out),font-weight .4s var(--ease),color .3s var(--ease),opacity .15s var(--ease)}
.f2-col ul a:hover::after,.f2-col ul a:focus-visible::after,.f3-col ul a:hover::after,.f3-col ul a:focus-visible::after{opacity:.45;filter:blur(0);transform:none}
:is(.f2-col,.f3-col):has(ul a:is(:hover,:focus-visible)) ul a:not(:is(:hover,:focus-visible)){opacity:.4}
/* micro reveals, same language as the Navigation 12 menu: a short rise, staggered; content stays visible without JS */
@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.js .rv:not(.in){opacity:0}
.rv.in{animation:rise .7s var(--ease-out) backwards;animation-delay:calc(var(--d,0) * 70ms + 60ms)}
@media(prefers-reduced-motion:reduce){.js .rv:not(.in){opacity:1}.rv.in{animation:none}}
.tm{color:var(--g500);font-size:13px;line-height:1.6}
.f1 .tm{margin-top:8px}
.f2-legal .tm,.f3-legal .tm{flex-basis:100%;margin-top:14px}
.f2-legal,.f3-legal{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:13px;color:var(--g500);line-height:1.4}
.f2-legal a:hover,.f2-legal button:hover,.f3-legal a:hover,.f3-legal button:hover{color:#fff}
/* prototype switcher (not part of the footer) */
.sw{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:99;display:flex;gap:2px;padding:3px;border-radius:999px;background:rgba(17,17,17,.88);backdrop-filter:blur(8px);box-shadow:0 2px 12px rgba(0,0,0,.25)}
.sw button{padding:6px 14px;border-radius:999px;font-size:13px;color:#d0d5dd}
.sw button:hover{color:#fff}
.sw button[aria-pressed=true]{background:#fff;color:#000}
.sw .lbl{padding:6px 10px 6px 12px;font-size:12px;color:#8a94a7}
`

const CSS_BASE: Record<1 | 2 | 3, string> = {
  1: `
/* Today's component (ui-base footer), surface set to pure black for now: 4-across grid, 20px headings, 14px links, logo + socials + legal row */
.f1{background:#000;width:100%;line-height:1.5}
.f1 .wrap{padding-top:96px;padding-bottom:96px}
.f1-grid{display:grid;grid-template-columns:repeat(4,1fr);row-gap:64px;padding-bottom:56px}
.f1-g{padding-right:32px}
.f1-g summary{list-style:none;display:flex;align-items:center;justify-content:space-between;pointer-events:none;cursor:default}
.f1-g summary::-webkit-details-marker{display:none}
.f1-g h2{font-size:20px;font-weight:500;line-height:140%;color:#fff;padding-bottom:9px}
.f1-g .chev{display:none}
.f1-g li{margin-bottom:6px}
.f1-g a{font-size:14px;font-weight:400;line-height:160%;letter-spacing:.14px;color:var(--g300)}
.f1-g a:hover,.f1-bottom a:hover,.f1-bottom button:hover{color:#fff}
.f1-bottom{display:flex;gap:20px;align-items:flex-start;margin-top:56px}
.f1-logo{flex:none}
.f1-logo svg{height:32px;width:auto}
.f1-right{flex:none;width:50%;min-width:0;margin-left:auto}
.f1-social{display:flex;flex-wrap:wrap;gap:12px 16px;margin-bottom:20px}
.f1-social a,.f1-legal{font-size:14px;line-height:160%;letter-spacing:.14px;color:var(--g300)}
.f1-legal{font-size:13px;line-height:1.6;color:var(--g300)}
.f1-legal button{color:var(--g300)}
@media(max-width:1023px){.f1-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:767px){
 .f1 .wrap{padding-top:0;padding-bottom:64px}
 .f1-grid{display:block;padding-bottom:0}
 .f1-g{padding:0;border-bottom:1px solid #9aa3b5}
 .f1-g summary{pointer-events:auto;cursor:pointer;padding:16px 0}
 .f1-g h2{font-size:18px;padding:0}
 .f1-g .chev{display:block}
 .f1-g[open] .chev{transform:rotate(180deg)}
 .f1-g ul{padding-bottom:24px}
 .f1-g li{margin:0 0 16px}
 .f1-bottom{display:block;margin-top:40px}
 .f1-social{justify-content:flex-start;margin:28px 0 12px}
 .f1-right{width:100%}
}`,
  2: `
/* Black page, one calm card on the secondary inverse surface: statement and CTA across the top, links lower left in three columns, space for an image lower right; hover from Navigation 12 */
.f2{padding:96px 24px 0}
.f2-wrap{width:min(1140px,100%);margin:0 auto}
.f2-card{background:#12161d;border-radius:8px;padding:48px}
.f2-top{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-bottom:64px}
.f2-head{max-width:760px;font-size:51px;line-height:1.1;font-weight:400;letter-spacing:normal;text-wrap:balance}
.f2-head span{display:block}
.f2-sub{margin-top:20px;max-width:560px;font-size:20px;line-height:1.4;color:var(--g500)}
.f2-main{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:48px}
.f2-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 24px}
.f2-col{min-width:0}
.f2-col h3{font-size:18px;font-weight:400;line-height:1.3;color:#fff;margin-bottom:20px}
.f2-col li{margin-bottom:12px}
.f2-touch{align-self:end;display:flex;align-items:center;justify-content:space-between;gap:24px}
.f2-touch p{font-size:20px;font-weight:400;line-height:1.3;color:#fff;white-space:nowrap}
.f2-touch .soc a{width:36px;height:36px;border-radius:999px}
.f2-touch .soc a svg{width:18px;height:18px}
.f2-logo{flex:none;display:inline-block}
.f2-logo svg{height:28px;width:auto}
.f2-below{display:flex;align-items:flex-start;gap:24px 56px;padding:64px 8px 48px;flex-wrap:wrap}
.f2-below .f2-logo{margin-top:-3px}
.f2-legal{padding:0;flex:1;min-width:0}
@media(max-width:1000px){
 .f2-card{padding:32px}
 .f2-top{flex-direction:column;align-items:flex-start;gap:32px}
 .f2-head{font-size:40px}
 .f2-main{grid-template-columns:1fr}
 .f2-touch{justify-content:flex-start;gap:32px;flex-wrap:wrap}
}
@media(max-width:700px){.f2-links{grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 28px}.f2-head{font-size:34px}}
@media(max-width:480px){.f2-links{grid-template-columns:1fr}}`,
  3: `
/* Bordered container (Oscilar), statement left and generous negative space (Sanity) */
.f3{padding:176px 0 0;overflow:hidden}
.f3-logo{display:inline-block}
.f3-logo svg{height:28px;width:auto}
.f3-top{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 40px;align-items:end;padding-bottom:88px}
.f3-side{justify-self:end}
.f3-head span{display:block}
.f3-hg{grid-column:span 3}
.f3-sub{margin-top:20px;max-width:560px;font-size:20px;line-height:1.4;color:var(--g500)}
.f3-head{font-size:51px;line-height:1.1;font-weight:400;letter-spacing:normal;text-wrap:balance}
.f3-body{font-size:14px;line-height:1.55;color:var(--g500)}
.f3-rows{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 40px;padding:0 0 72px}
.f3-sec{min-width:0;grid-column:span var(--n,1);padding-top:28px}
.f3-card{padding:28px;background:#12161d;border-radius:12px;align-self:start}
.f3-sec:not(.f3-card) .f3-brand{padding-bottom:18px;margin-bottom:17px;border-bottom:1px solid var(--line)}
.f3-brand{font-size:20px;font-weight:500;line-height:1.3;color:#fff;margin-bottom:36px}
.f3-cols{display:grid;grid-template-columns:repeat(var(--n,1),minmax(0,1fr));gap:0 40px}
.f3-stack{display:flex;flex-direction:column;gap:40px;min-width:0}
.f3-col h4{font-weight:400;font-size:16px;line-height:1.3;color:#a3acbd;margin-bottom:16px}
.f3-col li{margin-bottom:8px}
.f3-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 40px;align-items:start;padding:48px 0 56px;border-top:1px solid var(--line)}
.f3-id{display:flex;flex-direction:column;gap:24px}
.f3-legal{grid-column:2/-1;min-width:0;max-width:760px}
.f3-strip .soc a{width:36px;height:36px;border-radius:999px}
.f3-strip .soc a svg{width:18px;height:18px}
@media(max-width:900px){
 .f3{padding-top:96px}
 .f3-top{grid-template-columns:1fr;gap:32px;padding-bottom:56px}
 .f3-hg{grid-column:auto}
 .f3-head{font-size:36px}
 .f3-side{justify-self:start}
 .f3-rows{grid-template-columns:1fr;gap:48px;padding:32px 0 40px}
 .f3-sec{grid-column:auto;padding-top:0}
 .f3-card{padding:24px}
 .f3-strip{grid-template-columns:1fr;padding:32px 0 40px}
 .f3-legal{grid-column:auto}
}`,
}

const TOPIC_CSS = `
/* Organised by topic: one plain column per topic */
.ft{padding:176px 0 0;overflow:hidden}
.ft-top{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding-bottom:72px}
.ft-lede{margin-top:20px;max-width:560px;font-size:20px;line-height:1.4;color:var(--g500)}
.ft-head{max-width:820px;font-size:51px;line-height:1.1;font-weight:400;text-wrap:balance}
.ft-head span{display:block}
.ft-grid{display:grid;grid-template-columns:minmax(0,190fr) minmax(0,180fr) minmax(0,225fr) minmax(0,180fr) minmax(0,245fr);gap:0 30px;padding-bottom:80px}
.ft-col{min-width:0}
.ft-col h3{font-size:20px;font-weight:400;line-height:1.3;color:#fff}
.ft-col h3{margin-bottom:28px}
.ft-sub{font-size:16px;font-weight:400;line-height:1.3;color:#fff;margin:28px 0 16px}
.ft-col li{margin-bottom:8px}

.ft-support{display:grid;grid-template-columns:minmax(0,190fr) minmax(0,180fr) minmax(0,225fr) minmax(0,180fr) minmax(0,245fr);gap:0 30px;padding-bottom:80px;margin-top:-16px}
.ft-support h3{grid-column:1/-1;font-size:20px;font-weight:400;line-height:1.3;color:#fff;margin-bottom:28px}
.ft-sg{min-width:0}
.ft-sg .ft-sub{margin:0 0 16px}
.ft-sg li{margin-bottom:8px}
.ft-strip{display:flex;justify-content:space-between;align-items:flex-start;gap:24px 56px;padding:48px 0 56px;border-top:1px solid var(--line)}
.ft-id{flex:none;display:flex;flex-direction:column;gap:24px}
.ft-logo{display:inline-block}
.ft-logo svg{height:28px;width:auto}
.ft-strip .f3-legal{flex:1;min-width:0;max-width:760px}
.ft-strip .soc a{width:36px;height:36px;border-radius:999px}
.ft-strip .soc a svg{width:18px;height:18px}
@media(max-width:900px){.ft-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 32px}}
@media(max-width:900px){
 .ft{padding-top:96px}
 .ft-top{flex-direction:column;align-items:flex-start;padding-bottom:64px}
 .ft-head{font-size:36px}
 .ft-grid{padding-bottom:64px}
 .ft-strip{flex-direction:column}
}
@media(max-width:560px){.ft-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:48px 24px}.ft-support{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}}
@media(min-width:561px) and (max-width:900px){.ft-support{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 32px;margin-top:0}}`

// Prototype 4: Footer 3 with every brand in its own container
const CSS: Record<Variant, string> = {
  ...CSS_BASE,
  3: TOPIC_CSS,
  4: `${CSS_BASE[3]}
.f4 .f3-sec{padding:28px;background:#12161d;border-radius:12px;align-self:stretch}
.f4 .f3-brand{margin-bottom:0}
.f4 .f3-desc{font-size:14px;line-height:1.5;color:var(--g500);margin:8px 0 36px;max-width:46ch}
.f4 .f3-top,.f4 .f3-rows,.f4 .f3-strip{column-gap:16px}
.f4 .f3-rows{row-gap:16px}
.f4 .f3-sec{grid-column:2/-1}
.f4 .f3-sec:first-child{grid-column:1;grid-row:span 2}
.f4 .f3-cols{grid-template-columns:repeat(4,minmax(0,1fr))}
.f4 .f3-sec:first-child .f3-cols{grid-template-columns:minmax(0,1fr)}
@media(max-width:900px){.f4 .f3-sec{padding:24px;grid-column:auto}.f4 .f3-sec:first-child{grid-row:auto}.f4 .f3-cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 24px}}`,
}

// Dark theme: black fading into the secondary dark surface, with two large blurred organic shapes in light purple (lavender, heliotrope) rising from the bottom edge
const DARK_CSS = `
.f1,.f2,.f3,.ft{position:relative;isolation:isolate;overflow:clip;background:linear-gradient(180deg,#000 0%,#000 42%,#0b0e13 80%,#1a202b 100%),#000}
.f1::before,.f1::after,.f2::before,.f2::after,.f3::before,.f3::after,.ft::before,.ft::after{content:"";position:absolute;z-index:-1;pointer-events:none;filter:blur(56px);opacity:.75}
.f1::before,.f2::before,.f3::before,.ft::before{left:-8%;bottom:-110px;width:58%;height:300px;transform:rotate(-5deg);background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 600 220%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22rgb%28191%2C191%2C255%29%22 stop-opacity=%220.5%22/%3E%3Cstop offset=%221%22 stop-color=%22rgb%28178%2C136%2C247%29%22 stop-opacity=%220.3%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill=%22url%28%23g%29%22 d=%22M10 150 C0 80 90 30 220 28 C340 26 430 70 520 48 C580 34 600 70 590 120 C575 190 470 215 330 212 C190 210 20 230 10 150Z%22/%3E%3C/svg%3E") center/100% 100% no-repeat}
.f1::after,.f2::after,.f3::after,.ft::after{right:-5%;bottom:-150px;width:32%;height:340px;transform:rotate(12deg);background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 360%22 preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22rgb%28178%2C136%2C247%29%22 stop-opacity=%220.46%22/%3E%3Cstop offset=%221%22 stop-color=%22rgb%28223%2C223%2C255%29%22 stop-opacity=%220.24%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill=%22url%28%23g%29%22 d=%22M40 200 C20 130 90 90 170 110 C230 125 270 100 310 40 C350 -5 395 40 390 130 C385 240 320 340 200 350 C100 358 55 280 40 200Z%22/%3E%3C/svg%3E") center/100% 100% no-repeat}
.f2-legal,.f3-legal,.tm{color:#a3acbd}
/* Footer 4 (dark): near-black to slate, with one large soft periwinkle-to-purple glow sweeping in from the bottom right */
.f4,.ft{background:radial-gradient(ellipse 62% 52% at 100% 100%,rgba(128,112,168,.34) 0%,rgba(100,104,164,.2) 28%,rgba(70,82,132,.08) 54%,transparent 76%),radial-gradient(ellipse 36% 26% at 60% 100%,rgba(96,106,164,.12),transparent 72%),linear-gradient(180deg,#000 0%,#000 40%,#0a0c10 74%,#12151b 100%),#000}
.f4::before,.f4::after,.ft::before,.ft::after{display:none}
.f1{background:#000}
.f1::before,.f1::after{display:none}
.f4 .f3-sec{box-shadow:0 0 0 1px rgba(255,255,255,.05)}
.f4 .f3-col h4{color:#fff}
`

// Light theme: white page fading into brand colours at the bottom, white containers; toggled with data-theme="light" on <html> from the prototype page
const L = 'html[data-theme=light]'
const LIGHT_CSS = `
${L}{--g300:#475467;--g500:#667085;--line:#d0d5dd}
${L} body{color:#161c26;background:#fff}
${L} .btn{background:#161c26;color:#fff}
${L} .btn:hover{background:#344054}
${L} .btn:active{background:#475467}
${L} .soc a:hover{background:#d0d5dd}
${L} :is(.f2,.f3,.ft) .soc a{background:#000;color:#fff}
${L} :is(.f2,.f3,.ft) .soc a:hover{background:#344054}
${L} .f2-col ul a:hover,${L} .f2-col ul a:focus-visible,${L} .f3-col ul a:hover,${L} .f3-col ul a:focus-visible,${L} .f1-g a:hover,${L} .f1-bottom a:hover,${L} .f1-bottom button:hover,${L} .f2-legal a:hover,${L} .f2-legal button:hover,${L} .f3-legal a:hover,${L} .f3-legal button:hover,${L} .ft-strip .f3-legal a:hover{color:#000}
/* white at the top, then a long fade into brand colours at low opacity: honeydew, then punch at the very bottom */
${L} .f1,${L} .f2,${L} .f3,${L} .ft{background:#fff linear-gradient(180deg,rgba(243,254,162,0) 0%,rgba(243,254,162,0) 58%,rgba(243,254,162,.3) 80%,rgba(234,59,167,.07) 100%)}
${L} .f1-g h2,${L} .f2-col h3,${L} .f2-touch p,${L} .f3-brand,${L} .ft-col h3,${L} .ft-sub{color:#161c26}
${L} .f1-g{border-color:#d0d5dd}
/* the two card layouts start from the secondary surface (gray-100) so the white cards read against it */
${L} .f2,${L} .f3{background-color:#f2f4f7}
${L} .f2-card,${L} .f3-card,${L} .f4 .f3-sec{background:#fff;box-shadow:0 0 0 1px rgba(22,28,38,.08)}
${L} .f4{background:radial-gradient(ellipse 62% 52% at 100% 100%,rgba(234,59,167,.05) 0%,rgba(243,254,162,.22) 28%,rgba(243,254,162,.08) 54%,transparent 76%),radial-gradient(ellipse 36% 26% at 60% 100%,rgba(243,254,162,.12),transparent 72%),linear-gradient(180deg,rgba(243,254,162,0) 0%,rgba(243,254,162,0) 40%,rgba(243,254,162,.07) 74%,rgba(243,254,162,.16) 100%),#f2f4f7}
${L} .f3-col h4:not(.ft-sub),${L} .f2-legal,${L} .f3-legal,${L} .tm{color:#667085}
${L} .ft-support h3,${L} .ft-sg .ft-sub{color:#161c26}
${L} .f4 .f3-col h4{color:#000}
${L} .f2-logo svg [fill="#ffffff"],${L} .f3-logo svg [fill="#ffffff"],${L} .ft-logo svg [fill="#ffffff"],${L} .f1-logo svg [fill="#ffffff"]{fill:#170245}
${L} .inv svg{filter:none}
${L} .f1::before,${L} .f1::after,${L} .f2::before,${L} .f2::after,${L} .f3::before,${L} .f3::after,${L} .ft::before,${L} .ft::after{display:none}
${L} .f1{background:#f2f4f7}
`

const NOTES: Record<Variant, { title: string; bullets: string[] }> = {
  1: {
    title: 'Footer 1: current component',
    bullets: ['Today\'s component from the new site (commerce-web), links only', 'Three columns: Commerce, BigCommerce, Feedonomics', 'Single flat surface, no headline or CTA'],
  },
  2: {
    title: 'Footer 2: organized by brand, one card',
    bullets: [
      'Headline, sub line and button above one card',
      'Card holds three columns: Company, BigCommerce, Feedonomics; "Stay in touch" and social bottom right',
      'Simplest layout, but BigCommerce is the longest column (14 links)',
    ],
  },
  3: {
    title: 'Footer 3: organized by topic, no card',
    bullets: [
      'Five columns: Company, Build, Solutions, Get found, Resources; brand names only appear in link labels',
      'Support row (BigCommerce and Feedonomics) under the grid',
      'Feels most like one Commerce brand, but the topic labels risk making people think too hard',
    ],
  },
  4: {
    title: 'Footer 4: organized by brand, in containers',
    bullets: [
      'Three containers: Commerce, BigCommerce, Feedonomics, each with a short description',
      'Groups like Product, Solutions and Support sit inside each container',
      'Most SEO-friendly labels, and the tallest',
    ],
  },
}
const notesHtml = (v: Variant) =>
  `<div class="page-notes"><h2>${esc(NOTES[v].title)}</h2><ul>${NOTES[v].bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`

export function buildDoc(variant: Variant, start: Site = 'cm') {
  const sites = SITES.map(
    (s) => `<div class="site" data-site="${s}"${s === start ? '' : ' hidden'}>${RENDER[variant](s)}</div>`,
  ).join('')
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Footer prototype ${variant}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&family=Host+Grotesk:wght@400;500&display=swap" rel="stylesheet">
<style>${BASE_CSS}${CSS[variant]}${DARK_CSS}${LIGHT_CSS}</style></head>
<body>
${SITES.length > 1 ? `<div class="sw" role="group" aria-label="Preview the footer on"><span class="lbl">Footer on</span>${SITES.map(
    (s) => `<button type="button" data-s="${s}" aria-pressed="${s === start}">${SITE_LABEL[s]}</button>`,
  ).join('')}</div>` : ''}
<main class="page">${notesHtml(variant)}</main>
${variant === 1 ? '<p class="note">Footer 1 uses the current component on the new site (commerce-web).</p>' : ''}
${sites}
<script>
(function(){
  var btns=[].slice.call(document.querySelectorAll('.sw button'));
  var sites=[].slice.call(document.querySelectorAll('.site'));
  function show(s){
    sites.forEach(function(el){el.hidden=el.getAttribute('data-site')!==s});
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-s')===s))});
    try{history.replaceState(null,'','#'+s)}catch(e){}
    sync();
  }
  btns.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-s'))})});
  var mq=window.matchMedia('(min-width:768px)');
  function sync(){document.querySelectorAll('.f1-g').forEach(function(d){d.open=mq.matches})}
  mq.addEventListener('change',sync);sync();
  /* micro reveals (footers 2-4) */
  (function(){
    var sel=document.querySelector('.f2')?'.f2-col,.f2-touch,.f2-below':document.querySelector('.f3')?'.f3-head span,.f3-sub,.f3-side,.f3-sec,.f3-strip':document.querySelector('.ft')?'.ft-head span,.ft-lede,.ft-side,.ft-col,.ft-strip':'';
    if(!sel||!('IntersectionObserver' in window))return;
    var els=Array.prototype.slice.call(document.querySelectorAll(sel));
    document.documentElement.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--d',0);io.observe(el)});
  })();
  var h=(location.hash||'').slice(1);if(h==='cm'||h==='bc'||h==='fdx')show(h);
})();
</script></body></html>`
}
