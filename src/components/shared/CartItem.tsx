'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { QuantitySelector } from '@/components/shared/QuantitySelector'
import { formatPrice } from '@/lib/utils'
import type { CartItem as CartItemType } from '@/types'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="flex gap-4 py-6 border-b border-border last:border-0">
      <Link href={`/product/${item.product.slug}`} className="shrink-0">
        <div className="relative w-20 h-24 md:w-24 md:h-32 rounded-lg overflow-hidden bg-muted">
          <Image
            src={item.product.images[0]}
            alt={item.product.nameAr}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <Link href={`/product/${item.product.slug}`}>
            <h3 className="font-medium text-sm md:text-base text-foreground line-clamp-1">{item.product.nameAr}</h3>
          </Link>
          <button onClick={() => onRemove(item.id)} className="p-1 hover:text-destructive transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground mb-2">{item.product.category.nameAr}</p>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-3 h-3 rounded-full border border-border" style={{ backgroundColor: item.color.hex }} />
          <span className="text-xs text-muted-foreground">{item.color.nameAr}</span>
          <span className="text-xs text-muted-foreground">|</span>
          <span className="text-xs text-muted-foreground">{item.size} سم</span>
        </div>
        <div className="flex items-center justify-between">
          <QuantitySelector value={item.quantity} onChange={(q) => onUpdateQuantity(item.id, q)} />
          <span className="font-semibold text-sm">{formatPrice(item.product.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  )
}
