import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { COPY, PLANS, bestSaving, savingPct, type Plan } from './data'
import './PricingCards.css'

// One layout (the ledger), three colorways. See the `data-color` blocks in PricingCards.css.
export type Colorway = 1 | 2 | 3

const OPTIONS: { v: Colorway; label: string; to: string }[] = [
  { v: 2, label: 'Black', to: '/prototypes/pricing-1' },
  { v: 1, label: 'Outline', to: '/prototypes/pricing-2' },
  { v: 3, label: 'Tint', to: '/prototypes/pricing-3' },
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
      <path d="M3 8.6l3.2 3.2 6.8-7.2" />
    </svg>
  )
}

function Price({ plan, annual }: { plan: Plan; annual: boolean }) {
  const showAnnual = Boolean(plan.annual) && annual
  const amount = plan.custom ?? (showAnnual ? plan.annual : plan.monthly)
  const pct = savingPct(plan)
  const sale = showAnnual && pct > 0
  return (
    <div className="pc-price">
      <div className="pc-line">
        <p key={`${annual}`} className="pc-amt" data-custom={plan.custom ? '' : undefined}>
          {amount}
        </p>
      </div>
      <p className="pc-side">
        {plan.custom ? (
          plan.note
        ) : (
          <>
            {showAnnual && <s>{plan.monthly}</s>} <span>{COPY.monthlyNote}</span>
          </>
        )}
      </p>
      {/* the chips row is always reserved, so nothing jumps when billing toggles and every card's button stays level */}
      <div className="pc-chips">
        {!plan.custom && showAnnual && (
          <>
            <span className="pc-chip">{COPY.billedChip}</span>
            {sale && <span className="pc-off">{pct}% off</span>}
          </>
        )}
      </div>
    </div>
  )
}

// One plan. Five rows (head, price, description, features, button) sit on the parent grid via subgrid,
// so every row lines up from column to column whatever the copy length.
function PlanColumn({ plan, annual }: { plan: Plan; annual: boolean }) {
  const featured = Boolean(plan.badge)
  const [more, setMore] = useState(false)
  const moreId = `${useId()}-more`
  return (
    <article className="pc-card" data-badge={featured ? '' : undefined}>
      {featured && <span className="pc-pop">{plan.badge}</span>}
      <header className="pc-head">
        <h2 className="pc-name">{plan.name}</h2>
      </header>
      <p className="pc-desc">{plan.description}</p>
      <Price plan={plan} annual={annual} />
      <div className="pc-cta-row">
        {/* BC button component: filled for the featured plan, outlined for the rest */}
        <a href="#" className="pc-btn" data-variant={featured ? 'filled' : 'outlined'} onClick={(e) => e.preventDefault()}>
          {plan.cta}
        </a>
      </div>
      <div className="pc-feat">
        <ul className="pc-features">
          {plan.features.map((f) => (
            <li key={f}>
              <Check />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {/* phone only: this plan's full details open inside its own card (the bottom compare bar is hidden there) */}
        <button type="button" className="pc-more-btn" aria-expanded={more} aria-controls={moreId} onClick={() => setMore(!more)}>
          All {plan.name} features
          <span aria-hidden="true">{more ? '−' : '+'}</span>
        </button>
        <div id={moreId} className="pc-more" data-open={more} inert={!more}>
          <ul>
            {plan.details.map((d) => (
              <li key={d}>
                <Check />
                <span>{inline(d)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

function PricingCards({ colorway }: { colorway: Colorway }) {
  const [annual, setAnnual] = useState(true)
  const [open, setOpen] = useState(false)
  const [layout, setLayout] = useState<'cards' | 'table'>('table')
  const panelId = `${useId()}-panel`
  const saving = bestSaving(PLANS)

  return (
    <div className="pc" data-color={colorway} data-layout={layout}>
      <nav className="pc-switch" aria-label="Pricing pages">
        <Link to="/" className="pc-home" aria-label="Back to all prototypes">
          ←
        </Link>
        {OPTIONS.map((o) => (
          <Link key={o.v} to={o.to} aria-current={o.v === colorway ? 'page' : undefined}>
            {o.label}
          </Link>
        ))}
        <span className="pc-sep" aria-hidden="true" />
        <div className="pc-picks" role="group" aria-label="Card style">
          <button type="button" aria-pressed={layout === 'cards'} onClick={() => setLayout('cards')}>
            Separate cards
          </button>
          <button type="button" aria-pressed={layout === 'table'} onClick={() => setLayout('table')}>
            One container
          </button>
        </div>
      </nav>

      <div className="pc-inner">
        {/* Mockup only: the page furniture from the live pricing page, for context */}
        <nav className="pc-crumbs" aria-label="Breadcrumb">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Home
          </a>
          <span aria-hidden="true">›</span>
          <span>Pricing</span>
        </nav>
        <h1 className="pc-hero">
          <span>Start with a free trial.</span>
          <span>Scale when you’re ready.</span>
        </h1>
        <section className="pc-offer" aria-label="Limited-time offer">
          <div className="pc-offer-copy">
            <p className="pc-offer-eyebrow">Limited-time offer</p>
            <h2>Save 50% on your first year</h2>
            <p>Purchase a Core, Growth, or Scale annual plan by Dec 31*</p>
            <a href="#" className="pc-btn" data-variant="filled" onClick={(e) => e.preventDefault()}>
              Start a free trial
            </a>
          </div>
        </section>

        <div className="pc-tg" role="group" aria-label="Billing period">
          <button type="button" className="tg-lbl" aria-pressed={!annual} onClick={() => setAnnual(false)}>
            {COPY.monthlyLabel}
          </button>
          <button
            type="button"
            role="switch"
            aria-checked={annual}
            aria-label={`${COPY.monthlyLabel} / ${COPY.annualLabel}`}
            className="tg-track"
            onClick={() => setAnnual(!annual)}
          >
            <span className="tg-knob" />
          </button>
          <button type="button" className="tg-lbl" aria-pressed={annual} onClick={() => setAnnual(true)}>
            {COPY.annualLabel}
          </button>
          {saving > 0 && <span className="pc-save">Save up to {saving}%</span>}
        </div>

        <div className="pc-stage">
          <div className="pc-cards">
            <div className="pc-grid">
              {PLANS.map((p) => (
                <PlanColumn key={p.name} plan={p} annual={annual} />
              ))}
            </div>
          </div>
          <div className="pc-box">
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
                          <li key={d}>
                <Check />
                <span>{inline(d)}</span>
              </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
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
