import { Link } from '@tanstack/react-router'

export function SectionHeader({
  index,
  kicker,
  title,
  hot,
  viewAllTo,
  viewAllLabel = 'View all',
}: {
  index: string
  kicker: string
  title: string
  /** optional trailing word rendered molten */
  hot?: string
  viewAllTo?: string
  viewAllLabel?: string
}) {
  return (
    <div className="mb-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-sm text-bronze">{index}</span>
            <span className="kicker-forge">{kicker}</span>
          </div>
          <h2 className="font-engrave text-4xl font-extrabold leading-none tracking-tight text-bone sm:text-5xl">
            {title} {hot && <span className="text-molten">{hot}</span>}
          </h2>
        </div>
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="group hidden shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brass transition-colors hover:text-gold sm:flex"
          >
            {viewAllLabel}
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        )}
      </div>
      <div className="mt-5 rune-rule">
        <span className="font-mono text-[0.6rem] tracking-[0.3em] text-bronze">
          ✦
        </span>
      </div>
    </div>
  )
}
