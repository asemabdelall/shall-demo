'use client'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { ProductCard } from '@/components/shared/ProductCard'
import { getLimitedEdition } from '@/data/products'

export function LimitedEdition() {
  const items = getLimitedEdition()

  if (items.length === 0) return null

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          title="إصدار محدود"
          subtitle="قطع حصرية لن تتكرر، كل قطعة تحمل رقماً وتسلسلاً فريداً"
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
