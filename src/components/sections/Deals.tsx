import * as React from 'react'
import { SectionHeader } from '~/components/SectionHeader'
import { DEAL_TIERS, calcBonus, type DealTier } from '~/data/deals'
import { TONE_HEX } from '~/data/catalog'

export function Deals() {
  return (
    <section id="deals" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        index="02"
        kicker="Stacking Bonuses"
        title="Monster"
        hot="Deals"
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {DEAL_TIERS.map((tier) => (
          <DealCard key={tier.id} tier={tier} />
        ))}
      </div>

      <StackingCalculator />
    </section>
  )
}

function DealCard({ tier }: { tier: DealTier }) {
  const hex =
    tier.tone === 'gold'
      ? TONE_HEX.gold
      : tier.tone === 'ember'
        ? TONE_HEX.ember
        : TONE_HEX.patina

  return (
    <div className="group forge-plate relative overflow-hidden p-0">
      {/* banner art backdrop */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={tier.image}
          alt={tier.title}
          className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/60 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="font-mono text-lg" style={{ color: hex }}>
            {tier.index}
          </span>
          <span
            className="rounded-sm px-2 py-0.5 font-mono text-[0.55rem] font-bold uppercase tracking-[0.2em] text-forge-black"
            style={{ background: hex }}
          >
            {tier.kicker}
          </span>
        </div>
        <h3 className="absolute bottom-3 left-4 right-4 font-engrave text-2xl font-extrabold text-bone">
          {tier.title}
        </h3>
      </div>

      <div className="p-5">
        <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-brass">
          {tier.condition}
        </p>
        <ul className="space-y-2">
          {tier.lines.map((line, i) => (
            <li key={i} className="flex items-baseline justify-between gap-3">
              <span
                className="font-engrave text-lg font-bold"
                style={{ color: hex }}
              >
                {line.amount}
              </span>
              <span className="text-right text-sm text-ash">{line.label}</span>
            </li>
          ))}
        </ul>
        {tier.note && (
          <p className="mt-4 border-t border-ash-iron/40 pt-3 text-xs leading-relaxed text-muted">
            {tier.note}
          </p>
        )}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg,transparent,${hex},transparent)` }}
      />
    </div>
  )
}

function StackingCalculator() {
  const [total, setTotal] = React.useState(75)
  const result = calcBonus(total)
  const max = 250

  return (
    <div className="forge-plate tex-hammered mt-6 p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="kicker-forge mb-2">Live Calculator</p>
          <h3 className="font-engrave text-2xl font-bold text-bone">
            Drag to see your bonus stack
          </h3>
          <p className="mt-2 max-w-md text-sm text-ash">
            Bonuses stack every $50 spent. Move the dial and watch the molten
            tally climb.
          </p>

          <div className="mt-6">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wide text-ash">
                Order total
              </span>
              <span className="font-engrave text-2xl font-bold gold-leaf">
                ${total}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={max}
              step={5}
              value={total}
              onChange={(e) => setTotal(Number(e.target.value))}
              className="forge-range w-full"
              aria-label="Order total"
            />
            <div className="mt-1 flex justify-between font-mono text-[0.6rem] text-muted">
              <span>$0</span>
              <span>$25</span>
              <span>$50</span>
              <span>$100</span>
              <span>${max}</span>
            </div>
          </div>
        </div>

        {/* readout */}
        <div className="rounded-sm border border-ash-iron/60 bg-forge-black/50 p-6 text-center">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-ash">
            {result.tier}
          </p>
          <div className="my-3 font-engrave text-6xl font-black text-molten">
            +${result.bonus}
          </div>
          <div className="molten-line animate-molten mx-auto w-2/3" />
          {result.next && (
            <p className="mt-4 font-mono text-xs text-muted">
              At <span className="text-brass">${result.next.at}</span> →{' '}
              <span className="text-parchment">{result.next.gain}</span>
            </p>
          )}
          <p className="mt-3 font-engrave text-sm text-bone/80">
            You pay <span className="gold-leaf font-bold">${total}</span>, you
            get{' '}
            <span className="text-molten font-bold">
              ${total + result.bonus}
            </span>{' '}
            in value.
          </p>
        </div>
      </div>
    </div>
  )
}
