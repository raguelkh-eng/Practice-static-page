import type { BrandSection as BrandSectionType } from '../types'
import ProductCard from './ProductCard'

interface BrandSectionProps {
  section: BrandSectionType
}

export default function BrandSection({ section }: BrandSectionProps) {
  return (
    <section id={section.id} className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">
          {section.brandName}
        </h2>

        {section.tagline && (
          <p className="mt-3 text-xl font-bold text-slate-900">{section.tagline}</p>
        )}

        {section.description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-500">{section.description}</p>
        )}

        {section.stats && (
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {section.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-display text-slate-900">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {section.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
