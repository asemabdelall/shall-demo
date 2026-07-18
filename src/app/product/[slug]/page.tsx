'use client'

import { useState, use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Heart, Star, Truck, Shield, RotateCcw, Check, Share2, Plus, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/shared/Badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { Gallery } from '@/components/shared/Gallery'
import { ReviewCard } from '@/components/shared/ReviewCard'
import { ProductCard } from '@/components/shared/ProductCard'
import { QuantitySelector } from '@/components/shared/QuantitySelector'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { cn, formatPrice } from '@/lib/utils'
import { getProductBySlug, products } from '@/data/products'
import { reviews } from '@/data/reviews'
import type { ProductColor } from '@/types'

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)
  const { addItem } = useCart()
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlist()

  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(product?.colors[0] ?? null)
  const [selectedSize, setSelectedSize] = useState<string | null>(product?.sizes[0] ?? null)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-light">المنتج غير موجود</h1>
        <Link href="/shop" className="text-accent mt-4 inline-block">
          العودة إلى المتجر
        </Link>
      </div>
    )
  }

  const wishlisted = isInWishlist(product.id)
  const productReviews = reviews.filter((r) => r.productId === product.id)
  const recommendedProducts = products.filter((p) => p.category.id === product.category.id && p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) return
    addItem(product, selectedColor, selectedSize, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'تسوق', href: '/shop' },
            { label: product.category.nameAr, href: `/shop?category=${product.category.slug}` },
            { label: product.nameAr },
          ]}
        />
      </div>

      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <Gallery images={product.images} alt={product.nameAr} />

          <div className="md:sticky md:top-24 md:self-start">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase mb-2">
                  {product.category.name}
                </p>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-tight">
                  {product.nameAr}
                </h1>
              </div>
              <button
                onClick={() => (wishlisted ? removeFromWishlist(product.id) : addToWishlist(product))}
                className="p-2 hover:bg-secondary rounded-lg transition-colors shrink-0"
              >
                <Heart className={cn('w-5 h-5', wishlisted ? 'fill-destructive text-destructive' : '')} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-4 h-4',
                      i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'fill-muted text-muted'
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviewCount} تقييم)
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-2xl md:text-3xl font-semibold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                  <Badge variant="sale">-{product.discount}%</Badge>
                </>
              )}
            </div>

            <Separator className="mb-6" />

            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">اللون</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      'w-10 h-10 rounded-full border-2 transition-all',
                      selectedColor?.hex === color.hex
                        ? 'border-foreground scale-110'
                        : 'border-border hover:scale-105'
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.nameAr}
                  />
                ))}
              </div>
              {selectedColor && (
                <p className="text-xs text-muted-foreground mt-2">{selectedColor.nameAr}</p>
              )}
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">المقاس (سم)</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'px-4 py-2 text-sm rounded-lg border transition-all',
                      selectedSize === size
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-transparent text-foreground border-border hover:border-foreground'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <Button
                onClick={handleAddToCart}
                disabled={!selectedColor || !selectedSize}
                className={cn(
                  'flex-1 h-12 rounded-xl transition-all',
                  addedToCart
                    ? 'bg-green-600 hover:bg-green-600'
                    : 'bg-primary hover:bg-primary/90'
                )}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-4 h-4 ml-2" /> تمت الإضافة
                  </>
                ) : (
                  'أضف إلى السلة'
                )}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Truck, label: 'شحن مجاني للطلبات فوق 50 د.ك' },
                { icon: Shield, label: 'منتجات أصلية 100%' },
                { icon: RotateCcw, label: 'إرجاع مجاني خلال 14 يوم' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-[10px] md:text-xs text-muted-foreground leading-tight">{label}</p>
                </div>
              ))}
            </div>

            <Separator className="mb-6" />

            <Tabs defaultValue="description" className="mb-8">
              <TabsList className="w-full justify-start gap-6 bg-transparent border-b border-border rounded-none p-0 h-auto">
                <TabsTrigger
                  value="description"
                  className="text-sm data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0"
                >
                  الوصف
                </TabsTrigger>
                <TabsTrigger
                  value="features"
                  className="text-sm data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0"
                >
                  المميزات
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="text-sm data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0"
                >
                  التقييمات ({productReviews.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="pt-6">
                <p className="text-sm text-muted-foreground leading-relaxed">{product.descriptionAr}</p>
                <div className="mt-4">
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">الخامة:</span> {product.materialAr}
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="features" className="pt-6">
                <ul className="space-y-3">
                  {product.featuresAr.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="reviews" className="pt-6">
                {productReviews.length > 0 ? (
                  <div className="space-y-4">
                    {productReviews.map((review, i) => (
                      <ReviewCard key={review.id} review={review} index={i} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">لا توجد تقييمات بعد</p>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {recommendedProducts.length > 0 && (
          <div className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-light mb-8">قد يعجبك أيضاً</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recommendedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
