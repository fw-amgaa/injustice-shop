import { SectionHeader } from '~/components/SectionHeader'
import { ProductCard } from '~/components/ProductCard'
import { CURRENCY_PRODUCTS, normalize } from '~/data/catalog'

const CURRENCY = CURRENCY_PRODUCTS.map(normalize)

export function CurrencyShowcase() {
  return (
    <section
      id="currency"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeader
        index="05"
        kicker="Fuel the Grind"
        title="The Currency"
        hot="Vault"
        viewAllTo="/shop"
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {CURRENCY.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
