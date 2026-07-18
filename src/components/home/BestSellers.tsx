'use client'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { ProductCard } from '@/components/shared/ProductCard'
import { getBestSellers } from '@/data/products'

export function BestSellers() {
  const items = getBestSellers()

  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <SectionHeader
          title="الأكثر مبيعاً"
          subtitle="القطع الأكثر طلباً التي يثق بها عملاؤنا"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
