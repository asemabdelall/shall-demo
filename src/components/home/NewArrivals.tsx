'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { ProductCard } from '@/components/shared/ProductCard'
import { getNewArrivals, products } from '@/data/products'

export function NewArrivals() {
  const items = getNewArrivals().length > 0 ? getNewArrivals() : products.slice(0, 4)

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          title="وصل حديثاً"
          subtitle="تشكيلتنا الجديدة لهذا الموسم"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors font-medium"
          >
            تسوق جميع المنتجات الجديدة <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
