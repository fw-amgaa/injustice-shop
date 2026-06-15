import { Link } from '@tanstack/react-router'
import * as React from 'react'
import { SectionHeader } from '~/components/SectionHeader'
import {
  getCycleStatus,
  formatRange,
  type CycleStatus,
} from '~/data/cycles'

/* Live "This Week in Injustice" dashboard.
   Computed client-side from the current date (SSR shows a skeleton)
   to avoid hydration mismatch on date math. */
export function CycleTracker() {
  const [status, setStatus] = React.useState<CycleStatus | null>(null)

  React.useEffect(() => {
    setStatus(getCycleStatus(new Date()))
  }, [])

  return (
    <section
      id="cycle"
      className="relative scroll-mt-24 overflow-hidden border-y border-ash-iron/40 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(87,160,184,0.06),transparent_60%)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          kicker="Live Rotation Tracker"
          title="This Week in"
          hot="Injustice"
          viewAllTo="/cycle"
          viewAllLabel="Full cycle"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Phantom Zone — hero tile */}
          <PhantomTile status={status} />

          <Tile
            label="Weekly Challenge"
            value={status?.challenge}
            meta={status ? `Week ${status.weekNumber} of 54` : undefined}
            accent="#e8b33d"
            glyph="⚔"
          />
          <Tile
            label="Breakthrough Set"
            value={status?.breakthrough.chars.join(' · ')}
            meta={status ? `Set ${status.breakthrough.letter}` : undefined}
            accent="#f2641b"
            glyph="◈"
          />
          <Tile
            label="Online Battle Reward"
            value={status?.battleReward}
            meta="Special rewards rotation"
            accent="#57a0b8"
            glyph="🏆"
          />
          <Tile
            label="Survivor Gear Order"
            value={status?.survivor.join(' → ')}
            meta="Rotates in this fixed order"
            accent="#b8b2a6"
            glyph="🛡"
          />
          <CtaTile />
        </div>

        <p className="mt-5 font-mono text-[0.6rem] text-muted">
          * Projected from known anchor dates. The game occasionally deviates
          for holidays & events.
        </p>
      </div>
    </section>
  )
}

function PhantomTile({ status }: { status: CycleStatus | null }) {
  const pz = status?.phantom
  const active = pz?.active
  return (
    <div
      className={`forge-plate relative overflow-hidden p-5 ${
        active ? 'ring-1 ring-ember/50' : ''
      }`}
    >
      {active && (
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember to-transparent animate-ember" />
      )}
      <div className="flex items-center justify-between">
        <span className="kicker-forge">Phantom Zone</span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full text-lg ${
            active ? 'text-ember' : 'text-steel'
          }`}
        >
          👁
        </span>
      </div>

      {!status ? (
        <Skeleton />
      ) : (
        <>
          <div
            className={`mt-3 font-engrave text-2xl font-extrabold ${
              active ? 'text-molten' : 'text-bone'
            }`}
          >
            {active ? 'LIVE NOW' : 'Currently Off'}
          </div>
          <div className="mt-1 font-mono text-xs text-ash">
            {formatRange(pz!.range)}
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-engrave text-4xl font-black text-gold">
              {pz!.daysLeft}
            </span>
            <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">
              {active ? 'days left' : `days until return`}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

function Tile({
  label,
  value,
  meta,
  accent,
  glyph,
}: {
  label: string
  value?: string
  meta?: string
  accent: string
  glyph: string
}) {
  return (
    <div className="forge-plate group p-5">
      <div className="flex items-center justify-between">
        <span className="kicker-forge">{label}</span>
        <span className="text-lg opacity-70" style={{ color: accent }}>
          {glyph}
        </span>
      </div>
      {!value ? (
        <Skeleton />
      ) : (
        <>
          <div className="mt-3 font-engrave text-xl font-bold leading-snug text-bone">
            {value}
          </div>
          {meta && (
            <div className="mt-2 font-mono text-[0.65rem] uppercase tracking-wide text-muted">
              {meta}
            </div>
          )}
          <div
            className="mt-4 h-px w-full opacity-0 transition-opacity group-hover:opacity-100"
            style={{ background: `linear-gradient(90deg,${accent},transparent)` }}
          />
        </>
      )}
    </div>
  )
}

function CtaTile() {
  return (
    <Link
      to="/cycle"
      className="forge-plate forge-plate-deep group flex flex-col items-start justify-center gap-3 p-5 transition-transform hover:-translate-y-1"
    >
      <span className="kicker-forge">Plan Your Buys</span>
      <p className="font-engrave text-xl font-bold text-bone">
        See every rotation & shop the meta →
      </p>
      <span className="font-mono text-xs text-brass transition-transform group-hover:translate-x-1">
        Open full cycle tracker
      </span>
    </Link>
  )
}

function Skeleton() {
  return (
    <div className="mt-4 space-y-2">
      <div className="h-5 w-3/4 animate-pulse rounded bg-ash-iron/50" />
      <div className="h-3 w-1/2 animate-pulse rounded bg-ash-iron/30" />
    </div>
  )
}
