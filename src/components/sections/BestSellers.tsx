import { SectionHeader } from '~/components/SectionHeader'
import { ProductCard } from '~/components/ProductCard'
import { ALL_NORM } from '~/data/catalog'

const BEST = ALL_NORM.filter((p) => p.isBestSeller)

export function BestSellers() {
  return (
    <section
      id="cards"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeader
        index="04"
        kicker="Most Forged"
        title="Best"
        hot="Sellers"
        viewAllTo="/shop"
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {BEST.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
