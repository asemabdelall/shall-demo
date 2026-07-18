'use client'

import Link from 'next/link'
import { Trash2, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { ProductCard } from '@/components/shared/ProductCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { useWishlist } from '@/hooks/useWishlist'

export default function WishlistPage() {
  const { items, removeItem } = useWishlist()

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'المفضلة' }]} />
        <SectionHeader
          title="المفضلة"
          subtitle="القطع التي أعجبتك"
          align="start"
          className="mb-0"
        />
      </div>

      <div className="container">
        {items.length === 0 ? (
          <EmptyState type="wishlist" />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">{items.length} منتج</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => items.forEach((item) => removeItem(item.id))}
                className="text-xs text-muted-foreground"
              >
                إزالة الكل
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
