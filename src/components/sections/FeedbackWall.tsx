import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SectionHeader } from '~/components/SectionHeader'
import {
  TESTIMONIALS,
  PURCHASE_PINGS,
  type Testimonial,
} from '~/data/testimonials'
import { TONE_HEX } from '~/data/catalog'

export function FeedbackWall() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          index="06"
          kicker="Live From the Arena"
          title="Smiths"
          hot="Speak"
        />
        <LiveCounter />
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {TESTIMONIALS.map((t, i) => (
          <Card key={t.id} t={t} index={i} />
        ))}
      </div>

      <PurchasePing />
    </section>
  )
}

function Card({ t, index }: { t: Testimonial; index: number }) {
  const hex = TONE_HEX[t.tone]
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.2, 0.9, 0.25, 1] }}
      className="forge-plate break-inside-avoid p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-0.5" style={{ color: hex }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < t.rating ? '' : 'opacity-25'}>
              ★
            </span>
          ))}
        </div>
        <span className="rounded-sm border border-ash-iron/60 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-wide text-ash">
          ✓ verified order
        </span>
      </div>
      <p className="text-sm leading-relaxed text-bone/90">“{t.text}”</p>
      <div className="mt-4 flex items-center gap-3">
        <span
          className="grid h-9 w-9 place-items-center rounded-full font-engrave text-sm font-bold text-forge-black"
          style={{ background: hex }}
        >
          {t.name[0]}
        </span>
        <div className="min-w-0">
          <div className="truncate font-engrave text-sm font-bold text-parchment">
            {t.name}
          </div>
          <div className="truncate font-mono text-[0.58rem] uppercase tracking-wide text-muted">
            {t.location} · {t.item}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function LiveCounter() {
  const [n, setN] = React.useState<number | null>(null)
  React.useEffect(() => {
    setN(180 + Math.floor(Math.random() * 60))
    const id = window.setInterval(() => {
      setN((v) => {
        const base = v ?? 200
        const delta = Math.floor(Math.random() * 9) - 4
        return Math.max(120, base + delta)
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="mb-10 flex items-center gap-2.5 rounded-sm border border-ash-iron/60 bg-forge-black/50 px-3.5 py-2">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ember" />
      </span>
      <span className="font-mono text-xs text-ash">
        <span className="font-bold text-bone">{n ?? '—'}</span> smiths shopping
        now
      </span>
    </div>
  )
}

function PurchasePing() {
  const [idx, setIdx] = React.useState(-1)

  React.useEffect(() => {
    let i = 0
    const show = () => {
      setIdx(i % PURCHASE_PINGS.length)
      i++
      window.setTimeout(() => setIdx(-1), 3800)
    }
    const first = window.setTimeout(show, 1500)
    const id = window.setInterval(show, 5600)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [])

  const ping = idx >= 0 ? PURCHASE_PINGS[idx] : null

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 z-[55] w-72">
      <AnimatePresence>
        {ping && (
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.25, 1] }}
            className="glass-strong flex items-center gap-3 rounded-sm border border-ash-iron/60 p-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-bronze text-forge-black">
              ⚒
            </span>
            <div>
              <p className="text-xs text-bone">
                <span className="font-bold">{ping.name}</span> {ping.place} just
                forged
              </p>
              <p className="font-mono text-[0.6rem] text-brass">{ping.item}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
