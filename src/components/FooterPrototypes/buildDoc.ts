import commerceLogo from './logos/commerceLogo.svg?raw'
import commerceMark from './logos/commerceMark.svg?raw'
import bcLogo from './logos/bcLogo.svg?raw'
import bcMark from './logos/bcMark.svg?raw'
import fdxLogo from './logos/fdxLogo.svg?raw'
import fdxMark from './logos/fdxMark.svg?raw'
import {
  BRAND_NAME,
  BRAND_TAG,
  COOKIE,
  COPYRIGHT,
  CTA,
  LEGAL,
  SECTIONS,
  SITE_LABEL,
  SOCIALS,
  STATEMENT_BODY,
  STATEMENT_HEAD,
  type Group,
  type Site,
} from './data'

export type Variant = 1 | 2 | 3

// One consolidated site, one footer: only the merged (Commerce) version is shown
const SITES: Site[] = ['cm']

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Logos on a dark surface: wordmarks go white, brand colour marks stay
const LOGO: Record<Site, string> = {
  cm: commerceLogo.replace(/#170245/g, '#ffffff'),
  bc: bcLogo.replace(/#121118/g, '#ffffff'),
  fdx: `<span class="inv">${fdxLogo}</span>`,
}
const MARK: Record<'cm' | 'bc' | 'fdx', string> = {
  cm: commerceMark,
  bc: bcMark.replace(/#121118/g, '#ffffff'),
  fdx: `<span class="inv">${fdxMark}</span>`,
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
const ARROW =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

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
  if (site === 'cm') groups.push({ h: 'Commerce', links: ['About Commerce', 'Careers', 'Investors', 'Contact'] })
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
</div></div></div></footer>`
}

/* ---------- Prototype 2: black page, inverse-surface card rising from the bottom with a CTA ---------- */
function f2(site: Site) {
  const cta = CTA[site]
  const sections = SECTIONS[site]
  const body = sections
    .map((s) => {
      const head = s.brand
        ? `<div class="f2-brand"><span class="f2-mark">${MARK[s.brand]}</span><span class="f2-bn">${BRAND_NAME[s.brand]}</span><span class="f2-bt">${BRAND_TAG[s.brand]}</span></div>`
        : ''
      return `<div class="f2-sec">${head}<div class="f2-cols${s.brand ? ' f2-cols--3' : ''}">${s.groups
        .map((g) => `<div class="f2-col"><h3>${esc(g.h)}</h3><ul>${links(g)}</ul></div>`)
        .join('')}</div></div>`
    })
    .join('')
  const companyRow =
    site === 'cm'
      ? `<div class="f2-company"><span>Commerce</span>${['About Commerce', 'Careers', 'Investors', 'Contact'].map((l) => `<a href="#">${l}</a>`).join('')}</div>`
      : ''
  return `<footer class="f2"><div class="f2-card">
<div class="f2-cta">
<div class="f2-cta-copy"><h2>${esc(STATEMENT_HEAD)}</h2><p>${esc(STATEMENT_BODY)}</p></div>
<div class="f2-cta-btns"><a class="btn" href="#">${esc(cta.primary)}</a>${cta.ghosts.map((g) => `<a class="ghost" href="#">${esc(g)} ${ARROW}</a>`).join('')}</div>
</div>
<div class="f2-links">${body}${companyRow}</div>
<div class="f2-bar"><a class="f2-logo" href="#" aria-label="Commerce home">${LOGO.cm}</a>${socialRound()}</div>
<p class="f2-legal"><span>${esc(COPYRIGHT)}</span>${legalLinks()}</p>
</div></footer>`
}

/* ---------- Prototype 3: bordered container, statement left, lots of negative space ---------- */
function f3(site: Site) {
  const sections = SECTIONS[site]
  const body = sections
    .map((s) => {
      const head = s.brand
        ? `<div class="f3-brand"><span class="f3-mark">${MARK[s.brand]}</span><span>${BRAND_NAME[s.brand]}</span><em>${BRAND_TAG[s.brand]}</em></div>`
        : ''
      return `<div class="f3-sec">${head}<div class="f3-cols">${s.groups
        .map((g) => `<div class="f3-col"><h3>${esc(g.h)}</h3><ul>${links(g)}</ul></div>`)
        .join('')}</div></div>`
    })
    .join('')
  const company =
    site === 'cm'
      ? `<div class="f3-sec"><div class="f3-brand"><span class="f3-mark">${MARK.cm}</span><span>Commerce</span></div><div class="f3-cols"><div class="f3-col"><h3>Company</h3><ul>${['About Commerce', 'Careers', 'Investors', 'Contact'].map((l) => `<li><a href="#">${l}</a></li>`).join('')}</ul></div></div></div>`
      : ''
  return `<footer class="f3"><div class="wrap">
<div class="f3-box">
<div class="f3-main">
<aside class="f3-aside">
<a class="f3-logo" href="#" aria-label="Commerce home">${LOGO.cm}</a>
<p class="f3-head">${esc(STATEMENT_HEAD)}</p>
<p class="f3-body">${esc(STATEMENT_BODY)}</p>
<a class="f3-link" href="#">${esc(CTA[site].primary)} ${ARROW}</a>
</aside>
<div class="f3-links">${body}${company}</div>
</div>
<div class="f3-strip"><p class="f3-legal"><span>${esc(COPYRIGHT)}</span>${legalLinks()}</p>${socialRound()}</div>
</div>
<div class="f3-word" aria-hidden="true">${LOGO.cm}</div>
</div></footer>`
}

const RENDER: Record<Variant, (s: Site) => string> = { 1: f1, 2: f2, 3: f3 }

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
.page{flex:1;display:flex;align-items:center;justify-content:center;min-height:360px;color:var(--g600);font-size:14px;background:#fff;border-bottom:1px solid #e4e7ec}
body.dark .page{background:#000;border-bottom:0;color:var(--g800)}
.inv svg{filter:brightness(0) invert(1)}
.inv{display:inline-flex}
svg{display:block}
.site[hidden]{display:none}
.soc{display:flex;gap:8px}
.soc a{display:flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:10px;background:#232b3a;color:var(--g300)}
.soc a:hover{background:#2e384b;color:#fff}
.f2-legal,.f3-legal{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:13px;color:var(--g500);line-height:1.4}
.f2-legal a:hover,.f2-legal button:hover,.f3-legal a:hover,.f3-legal button:hover{color:#fff}
/* prototype switcher (not part of the footer) */
.sw{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:99;display:flex;gap:2px;padding:3px;border-radius:999px;background:rgba(17,17,17,.88);backdrop-filter:blur(8px);box-shadow:0 2px 12px rgba(0,0,0,.25)}
.sw button{padding:6px 14px;border-radius:999px;font-size:13px;color:#d0d5dd}
.sw button:hover{color:#fff}
.sw button[aria-pressed=true]{background:#fff;color:#000}
.sw .lbl{padding:6px 10px 6px 12px;font-size:12px;color:#8a94a7}
`

const CSS: Record<Variant, string> = {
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
.f1-bottom{display:flex;gap:20px;align-items:center;margin-top:56px}
.f1-logo{flex:none}
.f1-logo svg{height:32px;width:auto}
.f1-right{flex:1;min-width:0}
.f1-social{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px 16px}
.f1-social a,.f1-legal{font-size:14px;line-height:160%;letter-spacing:.14px;color:var(--g300)}
.f1-legal{font-size:13px;text-align:right;line-height:1.6;color:var(--g300)}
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
 .f1-legal{text-align:left}
}`,
  2: `
/* Black page, footer is the secondary inverse surface (gray-900) rising from the bottom edge */
.f2{padding:96px 24px 0}
.f2-card{width:min(1140px,100%);margin:0 auto;background:var(--g900);border-radius:28px 28px 0 0;border:1px solid var(--line);border-bottom:0;padding:64px 56px 32px;box-shadow:0 -32px 80px rgba(80,131,255,.10)}
.f2-cta{display:flex;align-items:flex-end;justify-content:space-between;gap:48px;padding-bottom:56px;border-bottom:1px solid var(--line)}
.f2-cta-copy{max-width:600px}
.f2-cta h2{font-size:40px;line-height:1.1;font-weight:500;letter-spacing:-.01em;text-wrap:balance}
.f2-cta p{margin-top:16px;font-size:16px;line-height:1.5;color:var(--g300);max-width:520px}
.f2-cta-btns{display:flex;flex-direction:column;align-items:flex-start;gap:14px;flex:none}
.btn{display:inline-flex;align-items:center;height:47px;padding:0 22px;background:#fff;color:#000;font-size:16px;border-radius:2px;white-space:nowrap}
.btn:hover{background:var(--g300)}
.btn:active{background:#e4e7ec}
.ghost{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--g300)}
.ghost:hover{color:#fff}
.ghost svg{transition:transform .2s ease}
.ghost:hover svg{transform:translateX(3px)}
.f2-links{padding:56px 0 48px;display:flex;flex-direction:column;gap:48px}
.f2-brand{display:flex;align-items:center;gap:10px;margin-bottom:28px;font-size:16px}
.f2-mark svg{width:20px;height:20px}
.f2-bn{font-weight:500}
.f2-bt{color:var(--g500);font-size:14px}
.f2-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:40px 32px}
.f2-cols--3{grid-template-columns:repeat(3,1fr)}
.f2-col h3{font-size:14px;font-weight:500;color:#fff;margin-bottom:16px}
.f2-col li{margin-bottom:11px}
.f2-col a{font-size:14px;line-height:1.35;color:var(--g300);display:inline-block}
.f2-col a:hover,.f2-company a:hover{color:#fff}
.f2-sec{min-width:0}
.f2-company{display:flex;gap:28px;align-items:center;flex-wrap:wrap;padding-top:32px;border-top:1px solid var(--line);font-size:14px}
.f2-company span{color:#fff;font-weight:500}
.f2-company a{color:var(--g300)}
.f2-bar{display:flex;align-items:center;justify-content:space-between;padding:32px 0 24px;border-top:1px solid var(--line)}
.f2-logo svg{height:28px;width:auto}
.f2-legal{padding-bottom:8px}
@media(max-width:900px){
 .f2{padding-top:64px}
 .f2-card{padding:40px 24px 24px;border-radius:20px 20px 0 0}
 .f2-cta{flex-direction:column;align-items:flex-start;gap:28px}
 .f2-cta h2{font-size:30px}
 .f2-cols--3{grid-template-columns:repeat(2,1fr)}
}`,
  3: `
/* Bordered container (Oscilar), statement left and generous negative space (Sanity) */
.f3{padding:96px 0 0;overflow:hidden}
.f3-box{border:1px solid var(--line);border-radius:16px}
.f3-main{display:grid;grid-template-columns:320px 1fr;gap:64px;padding:64px 56px 72px}
.f3-aside{display:flex;flex-direction:column;align-items:flex-start}
.f3-logo svg{height:28px;width:auto}
.f3-head{margin-top:48px;font-size:24px;line-height:1.25;font-weight:500;letter-spacing:-.005em;text-wrap:balance}
.f3-body{margin-top:16px;font-size:14px;line-height:1.55;color:var(--g500)}
.f3-link{margin-top:32px;display:inline-flex;align-items:center;gap:8px;font-size:14px;color:#fff;border-bottom:1px solid var(--g600);padding-bottom:3px}
.f3-link:hover{border-bottom-color:#fff}
.f3-link svg{transition:transform .2s ease}
.f3-link:hover svg{transform:translateX(3px)}
.f3-links{display:flex;flex-direction:column;gap:56px;min-width:0}
.f3-brand{display:flex;align-items:center;gap:10px;margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid var(--line);font-size:14px;font-weight:500}
.f3-brand em{font-style:normal;font-weight:400;color:var(--g500)}
.f3-mark svg{width:18px;height:18px}
.f3-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 32px}
.f3-col h3{font-family:'Geist Mono',ui-monospace,monospace;font-weight:400;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--g500);margin-bottom:20px}
.f3-col li{margin-bottom:10px}
.f3-col a{font-size:14px;line-height:1.35;color:var(--g300);display:inline-block}
.f3-col a:hover{color:#fff}
.f3-strip{display:flex;align-items:center;justify-content:space-between;gap:32px;padding:20px 56px;border-top:1px solid var(--line)}
.f3-strip .soc a{width:32px;height:32px;background:none;border-radius:6px}
.f3-strip .soc a svg{width:18px;height:18px}
.f3-strip .soc a:hover{background:#161c26}
.f3-word{margin-top:56px;opacity:.9;line-height:0}
.f3-word svg{width:100%;height:auto;margin-bottom:-6%}
.f3-word svg path{fill:var(--g900)!important}
@media(max-width:900px){
 .f3{padding-top:64px}
 .f3-main{grid-template-columns:1fr;gap:48px;padding:40px 24px 48px}
 .f3-cols{grid-template-columns:repeat(2,minmax(0,1fr))}
 .f3-strip{flex-direction:column;align-items:flex-start;padding:20px 24px}
}`,
}

export function buildDoc(variant: Variant, start: Site = 'cm') {
  const sites = SITES.map(
    (s) => `<div class="site" data-site="${s}"${s === start ? '' : ' hidden'}>${RENDER[variant](s)}</div>`,
  ).join('')
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Footer prototype ${variant}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&family=Host+Grotesk:wght@400;500&display=swap" rel="stylesheet">
<style>${BASE_CSS}${CSS[variant]}</style></head>
<body${variant === 1 ? '' : ' class="dark"'}>
${SITES.length > 1 ? `<div class="sw" role="group" aria-label="Preview the footer on"><span class="lbl">Footer on</span>${SITES.map(
    (s) => `<button type="button" data-s="${s}" aria-pressed="${s === start}">${SITE_LABEL[s]}</button>`,
  ).join('')}</div>` : ''}
<main class="page">Page content</main>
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
  var h=(location.hash||'').slice(1);if(h==='cm'||h==='bc'||h==='fdx')show(h);
})();
</script></body></html>`
}
