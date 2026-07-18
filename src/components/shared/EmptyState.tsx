'use client'

import { Heart, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EmptyStateProps {
  type: 'cart' | 'wishlist' | 'orders' | 'search'
}

const config = {
  cart: {
    icon: ShoppingBag,
    title: 'سلتك فارغة',
    description: 'تصفح مجموعتنا وأضف القطع المفضلة إلى سلتك',
    action: 'تسوق الآن',
    link: '/shop',
  },
  wishlist: {
    icon: Heart,
    title: 'قائمة الرغبات فارغة',
    description: 'احفظ القطع التي تعجبك وأضفها إلى المفضلة',
    action: 'تصفح المنتجات',
    link: '/shop',
  },
  orders: {
    icon: ShoppingBag,
    title: 'لا توجد طلبات',
    description: 'لم تقم بأي طلب بعد، ابدأ بالتسوق',
    action: 'تسوق الآن',
    link: '/shop',
  },
  search: {
    icon: Heart,
    title: 'لا توجد نتائج',
    description: 'لم نجد أي منتج مطابق لبحثك، جرب كلمات أخرى',
    action: 'تصفح جميع المنتجات',
    link: '/shop',
  },
}

export function EmptyState({ type }: EmptyStateProps) {
  const { icon: Icon, title, description, action, link } = config[type]

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6">
        <Icon className="w-7 h-7 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-medium text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-8 max-w-xs">{description}</p>
      <Link href={link}>
        <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-11">
          {action}
        </Button>
      </Link>
    </div>
  )
}
