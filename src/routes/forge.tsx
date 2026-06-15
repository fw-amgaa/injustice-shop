import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'
import { CHARACTER_CARDS, formatPrice, formatStat } from '~/data/catalog'

export const Route = createFileRoute('/forge')({
  component: ForgeStyleTile,
})

/* ============================================================
   GOD-FORGE — style tile / design lab.
   A specimen page to calibrate material, type & color before
   rebuilding the hero. Not a final layout.
   ============================================================ */

function ForgeStyleTile() {
  return (
    <div className="min-h-screen px-4 pb-32 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Masthead */}
        <header className="grain-warm relative mb-16 overflow-hidden">
          <p className="kicker-forge mb-4">
            Injustice Mobile Mods // Design Lab — v0.1
          </p>
          <h1 className="font-engrave text-6xl font-black leading-[0.9] tracking-tight sm:text-8xl">
            <span className="bronze-leaf">GOD</span>
            <span className="engrave">·</span>
            <span className="text-molten animate-ember">FORGE</span>
          </h1>
          <div className="rune-rule mt-6 max-w-2xl text-bronze">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brass">
              Mythic · Restrained Heat · Honest Oxidation
            </span>
          </div>
        </header>

        <Section n="01" title="Palette — drawn from metallurgy">
          <PaletteGroup
            label="Warm-black base (never blue-black)"
            swatches={[
              ['Forge-black', '#0a0807'],
              ['Soot', '#14110e'],
              ['Iron', '#1c1814'],
              ['Slag', '#2a2420'],
              ['Ash-iron', '#3a332c'],
            ]}
          />
          <PaletteGroup
            label="Metal"
            swatches={[
              ['Gunmetal', '#4b4843'],
              ['Steel', '#7d7a73'],
              ['Steel-hi', '#b8b2a6'],
            ]}
          />
          <PaletteGroup
            label="Bronze → molten gold (the star accent)"
            swatches={[
              ['Bronze-deep', '#6e4a1e'],
              ['Bronze', '#a06a2c'],
              ['Brass', '#c9a24b'],
              ['Gold', '#e8b33d'],
              ['Gold-pale', '#f2d27a'],
            ]}
          />
          <PaletteGroup
            label="Heat ramp — black-body radiation (used only where metal is hot)"
            swatches={[
              ['Dull-red', '#6e1a0e'],
              ['Ember', '#c23a12'],
              ['Orange', '#f2641b'],
              ['Straw', '#f7a53b'],
              ['White-hot', '#ffe7c2'],
            ]}
          />
          <PaletteGroup
            label="Blued-steel oxidation — the ONLY cool tone (tempering tint)"
            swatches={[
              ['Patina', '#2e4a57'],
              ['Plum', '#5b3a57'],
            ]}
          />
          <PaletteGroup
            label="Type"
            swatches={[
              ['Bone', '#ece3d2'],
              ['Parchment', '#d8cdb4'],
              ['Ash', '#9a9387'],
              ['Muted', '#6b655b'],
            ]}
          />
        </Section>

        <Section n="02" title="Typography — engraved, molten, stamped">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="forge-plate tex-hammered p-8">
              <p className="kicker-forge mb-3">Display — Cinzel, engraved</p>
              <h2 className="engrave text-5xl font-bold leading-tight">
                ARM THE
                <br />
                <span className="bronze-leaf">PANTHEON</span>
              </h2>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-ash">
                inscriptional · chiselled · sacred
              </p>
            </div>

            <div className="forge-plate forge-plate-deep p-8">
              <p className="kicker-forge mb-3">The single hot word</p>
              <h2 className="font-engrave text-5xl font-extrabold leading-tight text-parchment">
                FORGED FOR{' '}
                <span className="text-molten animate-ember">WAR</span>
              </h2>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-ash">
                molten fill + heat bloom · everything else stays cold
              </p>
            </div>

            <div className="forge-plate p-8">
              <p className="kicker-forge mb-3">Readout — Space Mono, stamped</p>
              <div className="space-y-1 font-mono text-sm text-parchment">
                <div>POWER&nbsp;&nbsp;&nbsp;:: 82,000</div>
                <div>HEALTH&nbsp;&nbsp;:: 179,000</div>
                <div>SERIAL&nbsp;&nbsp;:: 9F-117-AK</div>
                <div className="text-brass">PRICE&nbsp;&nbsp;&nbsp;:: $14.99</div>
              </div>
            </div>

            <div className="forge-plate p-8">
              <p className="kicker-forge mb-3">Body — Inter</p>
              <p className="max-w-prose text-bone/90">
                Elite character cards, mountains of currency, and end-game
                gear — forged to order. The arena does not forgive an
                under-built roster.
              </p>
              <p className="mt-3 text-sm text-ash">
                Muted supporting copy reads at ash-gray for hierarchy.
              </p>
            </div>
          </div>
        </Section>

        <Section n="03" title="Textures & material parts">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Swatch3D label="Hammered cast metal" className="tex-hammered" />
            <Swatch3D label="Damascus watering" className="tex-damascus" />
            <div className="forge-plate relative grid h-40 place-items-center p-4">
              <Rivets />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-ash">
                Forged plate + rivets
              </span>
            </div>
            <div className="grid h-40 place-items-center">
              <div className="nameplate px-6 py-3">
                <span className="bronze-leaf font-engrave text-xl font-bold tracking-wide">
                  DEATHSTROKE
                </span>
              </div>
            </div>
            <div className="grid h-40 place-items-center">
              <div className="proof-stamp h-24 w-24 text-[0.55rem]">
                <div>
                  PROOF
                  <br />
                  ★ DIAMOND ★
                  <br />
                  LVL 60
                </div>
              </div>
            </div>
            <div className="forge-plate flex h-40 flex-col items-center justify-center gap-4 p-4">
              <div className="molten-line animate-molten w-full" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-ash">
                Molten tap-line
              </span>
              <div className="rune-rule w-full">
                <span className="font-mono text-[0.6rem] tracking-[0.3em] text-bronze">
                  ✦
                </span>
              </div>
            </div>
          </div>
        </Section>

        <Section n="04" title="Buttons — struck steel & cast gold">
          <div className="flex flex-wrap items-center gap-5">
            <SparkButton variant="gold">Claim Your Arsenal</SparkButton>
            <SparkButton variant="steel">Enter the Armory</SparkButton>
            <span className="font-mono text-xs text-ash">
              ← click them: hammer-strike + spark burst
            </span>
          </div>
        </Section>

        <Section n="05" title="Product card — as a forged object">
          <div className="flex flex-wrap gap-8">
            <ForgedCard card={CHARACTER_CARDS[0]} />
            <ForgedCard card={CHARACTER_CARDS[2]} />
            <div className="max-w-xs self-center">
              <p className="text-bone/80">
                The glossy game art is the only saturated color — it sits
                windowed behind a metal frame with an engraved nameplate, a
                proof-stamp rarity roundel, gauge-style stats, and a struck
                brass price tag.{' '}
                <span className="text-brass">Hover</span> to heat the edge.
              </p>
            </div>
          </div>
        </Section>

        <Section n="06" title="Motion — physical, with weight">
          <div className="grid gap-6 sm:grid-cols-3">
            <MotionDemo label="Cool-on-load (replays)">
              <CoolOnLoad />
            </MotionDemo>
            <MotionDemo label="Rising sparks">
              <SparkField />
            </MotionDemo>
            <MotionDemo label="Stamp-in reveal">
              <StampIn />
            </MotionDemo>
          </div>
        </Section>

        <footer className="rune-rule mt-20">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted">
            End of specimen
          </span>
        </footer>
      </div>
    </div>
  )
}

/* ---------- layout helpers ---------- */

function Section({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-20">
      <div className="mb-7 flex items-baseline gap-4">
        <span className="font-mono text-sm text-bronze">{n}</span>
        <h2 className="font-engrave text-2xl font-bold tracking-wide text-bone">
          {title}
        </h2>
        <span className="h-px flex-1 bg-ash-iron/70" />
      </div>
      {children}
    </section>
  )
}

function PaletteGroup({
  label,
  swatches,
}: {
  label: string
  swatches: [string, string][]
}) {
  return (
    <div className="mb-6">
      <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ash">
        {label}
      </p>
      <div className="flex flex-wrap gap-3">
        {swatches.map(([name, hex]) => (
          <div key={hex} className="w-28">
            <div
              className="h-16 rounded-sm border border-ash-iron/60"
              style={{ background: hex }}
            />
            <div className="mt-1.5 font-engrave text-sm text-parchment">
              {name}
            </div>
            <div className="font-mono text-[0.65rem] uppercase text-muted">
              {hex}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Swatch3D({
  label,
  className,
}: {
  label: string
  className: string
}) {
  return (
    <div
      className={`relative grid h-40 place-items-center rounded-sm border border-ash-iron/60 ${className}`}
    >
      <span className="bg-forge-black/60 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-bone">
        {label}
      </span>
    </div>
  )
}

function Rivets() {
  return (
    <>
      <span className="rivet absolute left-2 top-2" />
      <span className="rivet absolute right-2 top-2" />
      <span className="rivet absolute bottom-2 left-2" />
      <span className="rivet absolute bottom-2 right-2" />
    </>
  )
}

function MotionDemo({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="forge-plate relative grid h-44 place-items-center overflow-hidden p-4">
      {children}
      <span className="absolute bottom-2 left-0 right-0 text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
    </div>
  )
}

/* ---------- interactive / motion demos ---------- */

function SparkButton({
  variant,
  children,
}: {
  variant: 'gold' | 'steel'
  children: React.ReactNode
}) {
  const [sparks, setSparks] = React.useState<
    { id: number; x: number; delay: number }[]
  >([])

  const burst = () => {
    const batch = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.round((Math.random() - 0.5) * 80),
      delay: Math.random() * 0.15,
    }))
    setSparks((s) => [...s, ...batch])
    window.setTimeout(() => {
      setSparks((s) => s.slice(batch.length))
    }, 900)
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={burst}
        className={variant === 'gold' ? 'btn-forge-gold' : 'btn-forge'}
      >
        {children}
      </button>
      <span className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center">
        {sparks.map((s) => (
          <span
            key={s.id}
            className="absolute h-1 w-1 rounded-full bg-straw"
            style={
              {
                boxShadow: '0 0 6px rgba(247,165,59,0.9)',
                ['--spark-x' as string]: `${s.x}px`,
                animation: `spark-rise 0.85s ease-out ${s.delay}s both`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
    </span>
  )
}

function CoolOnLoad() {
  const [k, setK] = React.useState(0)
  React.useEffect(() => {
    const id = window.setInterval(() => setK((v) => v + 1), 2400)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span
      key={k}
      className="animate-cool font-engrave text-4xl font-extrabold text-molten"
    >
      FORGED
    </span>
  )
}

const FIELD_SPARKS = Array.from({ length: 14 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * n * 12.9898) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    left: Math.round(r(1) * 100),
    x: Math.round((r(2) - 0.5) * 40),
    delay: Math.round(r(3) * 260) / 100,
    dur: Math.round((2 + r(4) * 2) * 100) / 100,
  }
})

function SparkField() {
  return (
    <div className="absolute inset-0">
      {FIELD_SPARKS.map((s, i) => (
        <span
          key={i}
          className="animate-spark absolute bottom-6 h-1 w-1 rounded-full bg-orange"
          style={
            {
              left: `${s.left}%`,
              boxShadow: '0 0 6px rgba(242,100,27,0.9)',
              ['--spark-x' as string]: `${s.x}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="molten-line animate-molten absolute inset-x-6 bottom-6" />
    </div>
  )
}

function StampIn() {
  const [k, setK] = React.useState(0)
  React.useEffect(() => {
    const id = window.setInterval(() => setK((v) => v + 1), 2000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span
      key={k}
      className="animate-stamp font-engrave text-3xl font-extrabold tracking-widest text-bronze"
    >
      INJUSTICE
    </span>
  )
}

/* ---------- forged product card ---------- */

function ForgedCard({ card }: { card: (typeof CHARACTER_CARDS)[number] }) {
  return (
    <div className="group forge-plate w-64 p-3 transition-transform duration-300 hover:-translate-y-1">
      {/* heat edge on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <Rivets />
        {/* art window */}
        <div className="relative mx-1 mt-1 overflow-hidden rounded-sm border border-ash-iron">
          <img
            src={card.image}
            alt={`${card.version} ${card.name}`}
            className="aspect-square w-full object-cover"
          />
          <div className="proof-stamp absolute right-2 top-2 h-12 w-12 text-[0.4rem]">
            <div>
              ★{card.star.count}
              <br />
              LVL{card.charLevel}
            </div>
          </div>
        </div>

        {/* nameplate */}
        <div className="nameplate mx-1 mt-3 px-3 py-2 text-center">
          <div className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash">
            {card.version}
          </div>
          <div className="bronze-leaf font-engrave text-xl font-bold">
            {card.name}
          </div>
        </div>

        {/* gauge stats */}
        <div className="mx-1 mt-3 grid grid-cols-2 gap-2">
          <Gauge label="PWR" value={formatStat(card.power)} pct={68} />
          <Gauge label="HP" value={formatStat(card.health)} pct={88} />
        </div>

        {/* price + cta */}
        <div className="mx-1 mt-4 flex items-center justify-between">
          <span className="nameplate px-3 py-1 gold-leaf font-engrave text-lg font-bold">
            {formatPrice(card.price)}
          </span>
          <button type="button" className="btn-forge px-4 py-2 text-xs">
            Forge
          </button>
        </div>
      </div>
    </div>
  )
}

function Gauge({
  label,
  value,
  pct,
}: {
  label: string
  value: string
  pct: number
}) {
  return (
    <div className="rounded-sm border border-ash-iron/70 bg-forge-black/50 px-2 py-1.5">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[0.6rem] tracking-widest text-ash">
          {label}
        </span>
        <span className="font-mono text-xs text-parchment">{value}</span>
      </div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-ash-iron/60">
        <div
          className="h-full bg-gradient-to-r from-ember to-straw"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
