'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingBag, Heart, User, Grid3X3 } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'الرئيسية', icon: Home },
  { href: '/shop', label: 'تسوق', icon: ShoppingBag },
  { href: '/categories', label: 'التصنيفات', icon: Grid3X3 },
  { href: '/wishlist', label: 'المفضلة', icon: Heart, badge: 'wishlist' as const },
  { href: '/account', label: 'حسابي', icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  const { itemCount: cartCount } = useCart()
  const { itemCount: wishlistCount } = useWishlist()

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background border-t border-border">
      <div className="flex items-center justify-around h-14">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href
          const count = badge === 'wishlist' ? wishlistCount : cartCount

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-0 flex-1 h-full transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span className={cn(
                'relative flex items-center justify-center w-9 h-9 rounded-xl transition-colors',
                isActive && 'bg-primary/10'
              )}>
                <Icon className="w-[20px] h-[20px]" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-[15px] h-[15px] rounded-full bg-accent text-[7px] font-bold flex items-center justify-center text-accent-foreground shadow-sm">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </span>
              <span className={cn('text-[10px] leading-none', isActive ? 'font-semibold' : 'font-medium')}>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
