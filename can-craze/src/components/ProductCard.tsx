import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-56 items-center justify-center bg-slate-50 p-6">
        <img
          src={product.image || '/images/can-placeholder.png'}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className={`text-base font-bold ${product.accentText}`}>{product.name}</h3>
        <p className="text-sm leading-relaxed text-slate-500">{product.description}</p>

        <button
          type="button"
          className={`mt-3 w-fit rounded-md px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 ${product.accentBg}`}
        >
          Learn More
        </button>
      </div>
    </article>
  )
}