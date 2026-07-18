'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Heart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/shared/Badge'
import { cn, formatPrice } from '@/lib/utils'
import { useWishlist } from '@/hooks/useWishlist'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  priority?: boolean
  className?: string
}

export function ProductCard({ product, priority, className }: ProductCardProps) {
  const { isInWishlist, addItem, removeItem } = useWishlist()
  const wishlisted = isInWishlist(product.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className={cn('group', className)}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted rounded-lg mb-4">
          <Image
            src={product.images[0]}
            alt={product.nameAr}
            fill
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
          {product.discount && (
            <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs px-2 py-0.5">
              -{product.discount}%
            </Badge>
          )}
          {product.isNew && !product.discount && (
            <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs px-2 py-0.5">
              جديد
            </Badge>
          )}
          {product.isLimitedEdition && (
            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs px-2 py-0.5">
              إصدار محدود
            </Badge>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              wishlisted ? removeItem(product.id) : addItem(product)
            }}
            className="absolute top-3 left-3 md:left-auto md:right-3 md:top-auto md:bottom-3 p-2 rounded-full bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm hover:bg-white"
          >
            <Heart className={cn('w-4 h-4 transition-colors', wishlisted ? 'fill-destructive text-destructive' : 'text-foreground')} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <Button size="sm" className="w-full bg-white text-foreground hover:bg-white/90 rounded-full text-xs">
              إضافة إلى السلة
            </Button>
          </div>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground tracking-wider uppercase">{product.category.name}</p>
          <h3 className="font-medium text-sm leading-tight text-foreground line-clamp-1">{product.nameAr}</h3>
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-accent text-accent" />
            <span className="text-xs text-muted-foreground">{product.rating}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-foreground">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.map((color) => (
              <span
                key={color.hex}
                className="w-3.5 h-3.5 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.nameAr}
              />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
