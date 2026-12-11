import { useEffect, useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { COPY, PLANS, bestSaving, savingPct, type Plan } from './data'
import './PricingCards.css'

// One layout (the ledger), three colorways. See the `data-color` blocks in PricingCards.css.
export type Colorway = 1 | 2 | 3

const OPTIONS: { v: Colorway; label: string; to: string }[] = [
  { v: 1, label: 'Glow', to: '/prototypes/pricing-1' },
  { v: 2, label: 'Mono', to: '/prototypes/pricing-2' },
  { v: 3, label: 'Mist', to: '/prototypes/pricing-3' },
]

// [label](url) links only, nothing else is interpreted
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const i = m.index ?? 0
    if (i > last) out.push(text.slice(last, i))
    out.push(
      <a key={i} href={m[2]}>
        {m[1]}
      </a>,
    )
    last = i + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function Check() {
  return (
    <svg className="pc-check" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 8.6l3.6 3.6 7.4-8" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Price({ plan, annual }: { plan: Plan; annual: boolean }) {
  const showAnnual = Boolean(plan.annual) && annual
  const amount = plan.custom ?? (showAnnual ? plan.annual : plan.monthly)
  const note = plan.note ?? (showAnnual ? COPY.annualNote : COPY.monthlyNote)
  return (
    <div className="pc-price">
      <p key={`${annual}`} className="pc-amt" data-custom={plan.custom ? '' : undefined}>
        {amount}
      </p>
      <p className="pc-note">
        {showAnnual && <s>{plan.monthly}</s>} {note}
      </p>
    </div>
  )
}

// One plan. Five rows (head, price, description, features, button) sit on the parent grid via subgrid,
// so every row lines up from column to column whatever the copy length.
function PlanColumn({ plan, annual }: { plan: Plan; annual: boolean }) {
  const pct = savingPct(plan)
  const featured = Boolean(plan.badge)
  return (
    <article className="pc-card" data-badge={featured ? '' : undefined}>
      {featured && <span className="pc-badge">{plan.badge}</span>}
      <header className="pc-head">
        <h2 className="pc-name">{plan.name}</h2>
        {annual && pct > 0 && <span className="pc-off">Save {pct}%</span>}
      </header>
      <Price plan={plan} annual={annual} />
      <p className="pc-desc">{plan.description}</p>
      <ul className="pc-features">
        {plan.features.map((f) => (
          <li key={f}>
            <Check />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="pc-cta-row">
        {/* BC button component: filled for the featured plan, outlined for the rest */}
        <a href="#" className="pc-btn" data-variant={featured ? 'filled' : 'outlined'} onClick={(e) => e.preventDefault()}>
          {plan.cta}
        </a>
      </div>
    </article>
  )
}

function PricingCards({ colorway }: { colorway: Colorway }) {
  const [annual, setAnnual] = useState(true)
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(() => localStorage.getItem('pricing-theme') !== 'dark')
  const panelId = `${useId()}-panel`
  const saving = bestSaving(PLANS)

  useEffect(() => {
    localStorage.setItem('pricing-theme', light ? 'light' : 'dark')
  }, [light])

  return (
    <div className="pc" data-color={colorway} data-theme={light ? 'light' : 'dark'}>
      <nav className="pc-switch" aria-label="Pricing colorways">
        <Link to="/" className="pc-home" aria-label="Back to all prototypes">
          ←
        </Link>
        {OPTIONS.map((o) => (
          <Link key={o.v} to={o.to} aria-current={o.v === colorway ? 'page' : undefined}>
            {o.label}
          </Link>
        ))}
      </nav>
      <button type="button" className="pc-theme" aria-pressed={light} aria-label="Light mode" onClick={() => setLight((v) => !v)}>
        {light ? '☀' : '☾'}
      </button>

      <div className="pc-inner">
        <div className="pc-tg" role="group" aria-label="Billing period">
          <button type="button" className="tg-lbl" aria-pressed={!annual} onClick={() => setAnnual(false)}>
            {COPY.monthlyLabel}
          </button>
          <button type="button" role="switch" aria-checked={annual} aria-label={`${COPY.monthlyLabel} / ${COPY.annualLabel}`} className="tg-track" onClick={() => setAnnual(!annual)}>
            <span className="tg-knob" />
          </button>
          <button type="button" className="tg-lbl" aria-pressed={annual} onClick={() => setAnnual(true)}>
            {COPY.annualLabel}
          </button>
          {saving > 0 && <span className="pc-save">Save up to {saving}%</span>}
        </div>

        <div className="pc-stage">
          <div className="pc-grid">
            {PLANS.map((p) => (
              <PlanColumn key={p.name} plan={p} annual={annual} />
            ))}
          </div>
          <button type="button" className="pc-cmp" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
            {COPY.compare}
            <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
          <div id={panelId} className="pc-panel" data-open={open} inert={!open}>
            <div>
              <div className="pc-panel-cols">
                {PLANS.map((p) => (
                  <section key={p.name}>
                    <h3>{p.name}</h3>
                    <ul>
                      {p.details.map((d) => (
                        <li key={d}>{inline(d)}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pc-foot">
          <p>{COPY.promo}</p>
          <p>{inline(COPY.gmv)}</p>
        </div>
      </div>
    </div>
  )
}

export default PricingCards
