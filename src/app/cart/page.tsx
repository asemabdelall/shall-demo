'use client'

import Link from 'next/link'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { CartItem } from '@/components/shared/CartItem'
import { EmptyState } from '@/components/shared/EmptyState'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart()

  const shipping = subtotal >= 50 ? 0 : 5
  const total = subtotal + shipping

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'سلة التسوق' }]} />
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-light mb-8">سلة التسوق</h1>
      </div>

      <div className="container">
        {items.length === 0 ? (
          <EmptyState type="cart" />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">{items.length} منتج</p>
                <button onClick={clearCart} className="text-xs text-muted-foreground hover:text-destructive">
                  إفراغ السلة
                </button>
              </div>
              <div>
                {items.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 md:sticky md:top-24">
                <h3 className="font-medium text-lg mb-4">ملخص الطلب</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">المجموع</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">الشحن</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-green-600">مجاني</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {subtotal < 50 && (
                    <p className="text-xs text-accent">
                      أضفي {formatPrice(50 - subtotal)} للحصول على شحن مجاني
                    </p>
                  )}
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>الإجمالي</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
                <Link href="/checkout">
                  <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-sm">
                    إتمام الطلب
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button variant="ghost" className="w-full mt-2 text-sm text-muted-foreground">
                    متابعة التسوق
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
