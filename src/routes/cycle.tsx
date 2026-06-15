import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'
import {
  WEEKLY_CHALLENGES,
  PHANTOM_ZONE,
  BREAKTHROUGH_SETS,
  BATTLE_REWARDS,
  SURVIVOR_ORDER,
  getCycleStatus,
  formatRange,
  type CycleStatus,
} from '~/data/cycles'

export const Route = createFileRoute('/cycle')({
  component: CyclePage,
})

function CyclePage() {
  const [status, setStatus] = React.useState<CycleStatus | null>(null)
  const [todayUTC, setTodayUTC] = React.useState<number | null>(null)

  React.useEffect(() => {
    const now = new Date()
    setStatus(getCycleStatus(now))
    setTodayUTC(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    )
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <p className="kicker-forge mb-2">Live Rotation Intelligence</p>
      <h1 className="font-engrave text-5xl font-extrabold text-bone sm:text-6xl">
        The <span className="text-molten">Cycle</span> Tracker
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-ash">
        Every known Injustice Mobile rotation, projected from anchor dates so
        you can plan your buys around the meta. The game occasionally deviates
        for holidays — treat distant projections as estimates.
      </p>

      {/* Phantom Zone banner */}
      <PhantomBanner status={status} />

      {/* Weekly Challenge */}
      <Block title="Weekly Challenge" sub="54-week loop" index="01">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {WEEKLY_CHALLENGES.map((c, i) => {
            const current = status?.challengeIndex === i
            return (
              <Row
                key={i}
                n={`W${i + 1}`}
                label={c}
                current={current}
              />
            )
          })}
        </div>
      </Block>

      {/* Phantom Zone schedule */}
      <Block title="Phantom Zone Schedule" sub="≈2 weeks on / 2 weeks off" index="02">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {PHANTOM_ZONE.map((r, i) => {
            const startUTC = parseUTC(r.start)
            const endUTC = parseUTC(r.end)
            const active =
              todayUTC != null && todayUTC >= startUTC && todayUTC <= endUTC
            const upcoming = todayUTC != null && startUTC > todayUTC
            return (
              <div
                key={i}
                className={`forge-plate flex items-center justify-between p-3 ${
                  active ? 'ring-1 ring-ember/50' : ''
                }`}
              >
                <span className="font-mono text-xs text-parchment">
                  {formatRange(r)}
                </span>
                <span
                  className={`font-mono text-[0.6rem] uppercase tracking-wide ${
                    active
                      ? 'text-ember'
                      : upcoming
                        ? 'text-brass'
                        : 'text-muted'
                  }`}
                >
                  {active ? 'LIVE' : upcoming ? 'upcoming' : 'past'}
                </span>
              </div>
            )
          })}
        </div>
      </Block>

      {/* Breakthrough */}
      <Block title="Breakthrough Rotation" sub="12 sets" index="03">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BREAKTHROUGH_SETS.map((set) => {
            const current = status?.breakthrough.letter === set.letter
            return (
              <div
                key={set.letter}
                className={`forge-plate p-4 ${current ? 'ring-1 ring-gold/50' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-engrave text-2xl font-black text-bronze">
                    {set.letter}
                  </span>
                  {current && (
                    <span className="font-mono text-[0.55rem] uppercase tracking-wide text-gold">
                      ● This week
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-bone">
                  {set.chars.join(' · ')}
                </p>
              </div>
            )
          })}
        </div>
      </Block>

      {/* Battle rewards */}
      <Block title="Online Battle Rewards" sub="weekly special reward" index="04">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {BATTLE_REWARDS.map((reward, i) => (
            <Row
              key={i}
              n={`W${i + 1}`}
              label={reward}
              current={status?.battleIndex === i}
            />
          ))}
        </div>
      </Block>

      {/* Survivor */}
      <Block title="Survivor Gear Order" sub="fixed order; per-player offset" index="05">
        <div className="flex flex-wrap items-center gap-3">
          {SURVIVOR_ORDER.map((s, i) => (
            <React.Fragment key={s}>
              <div className="forge-plate px-5 py-3">
                <span className="font-engrave text-lg font-bold text-parchment">
                  {s}
                </span>
              </div>
              {i < SURVIVOR_ORDER.length - 1 && (
                <span className="text-brass">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </Block>
    </div>
  )
}

function parseUTC(d: string): number {
  const [y, m, day] = d.split('-').map(Number)
  return Date.UTC(y, m - 1, day)
}

function PhantomBanner({ status }: { status: CycleStatus | null }) {
  const pz = status?.phantom
  return (
    <div
      className={`forge-plate tex-hammered mt-10 flex flex-wrap items-center justify-between gap-6 p-6 ${
        pz?.active ? 'ring-1 ring-ember/50' : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="text-4xl">👁</span>
        <div>
          <p className="kicker-forge">Phantom Zone</p>
          <p className="font-engrave text-3xl font-black text-bone">
            {!status ? '…' : pz?.active ? (
              <span className="text-molten">LIVE NOW</span>
            ) : (
              'Currently Off'
            )}
          </p>
          {status && (
            <p className="font-mono text-xs text-ash">
              {formatRange(pz!.range)}
            </p>
          )}
        </div>
      </div>
      {status && (
        <div className="text-right">
          <span className="font-engrave text-5xl font-black text-gold">
            {pz!.daysLeft}
          </span>
          <p className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">
            {pz!.active ? 'days remaining' : 'days until return'}
          </p>
        </div>
      )}
    </div>
  )
}

function Block({
  title,
  sub,
  index,
  children,
}: {
  title: string
  sub: string
  index: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-14">
      <div className="mb-5 flex items-baseline gap-3">
        <span className="font-mono text-sm text-bronze">{index}</span>
        <h2 className="font-engrave text-2xl font-bold text-bone">{title}</h2>
        <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">
          {sub}
        </span>
        <span className="h-px flex-1 bg-ash-iron/50" />
      </div>
      {children}
    </section>
  )
}

function Row({
  n,
  label,
  current,
}: {
  n: string
  label: string
  current?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-sm border px-3 py-2 ${
        current
          ? 'border-gold/60 bg-gold/5'
          : 'border-ash-iron/50 bg-forge-black/40'
      }`}
    >
      <span
        className={`font-mono text-[0.6rem] ${current ? 'text-gold' : 'text-muted'}`}
      >
        {n}
      </span>
      <span
        className={`truncate text-xs ${current ? 'font-bold text-bone' : 'text-ash'}`}
      >
        {label}
      </span>
      {current && <span className="ml-auto text-[0.6rem] text-gold">●</span>}
    </div>
  )
}
