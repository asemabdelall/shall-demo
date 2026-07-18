'use client'

import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Home, Grid3X3, Phone } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { cn } from '@/lib/utils'
import { SearchBar } from '@/components/shared/SearchBar'
import { categories } from '@/data/categories'

const navLinks = [
  { href: '/shop', label: 'تسوق' },
  { href: '/categories', label: 'التصنيفات' },
  { href: '/about', label: 'قصتنا' },
  { href: '/contact', label: 'اتصل بنا' },
]

export function Header() {
  const pathname = usePathname()
  const { itemCount: cartCount } = useCart()
  const { itemCount: wishlistCount } = useWishlist()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(true)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-sm">
        <div className="container grid grid-cols-3 items-center h-16 md:h-22">
          <div className="flex items-center gap-1 justify-self-start">
            <button
              className="md:hidden p-2 -mr-2 hover:bg-secondary/60 rounded-xl transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <nav className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative px-3 lg:px-4 py-2 text-sm rounded-xl transition-colors',
                      isActive
                        ? 'text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent rounded-full"
                      />
                    )}
                  </Link>
                )
              })}
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={cn(
                    'flex items-center gap-1 px-3 lg:px-4 py-2 text-sm rounded-xl transition-colors',
                    dropdownOpen
                      ? 'text-foreground bg-secondary/60'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                  )}
                >
                  التصنيفات <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-200', dropdownOpen && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute top-full left-0 mt-2 w-64 bg-card/95 backdrop-blur-xl border border-border/70 rounded-2xl shadow-xl p-2.5"
                    >
                      {categories.map((cat, i) => (
                        <motion.div
                          key={cat.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <Link
                            href={`/shop?category=${cat.slug}`}
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl hover:bg-secondary/80 transition-colors group"
                          >
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center text-xs font-medium text-primary shrink-0 group-hover:from-primary/10 group-hover:to-accent/20 transition-colors">
                              {cat.nameAr.slice(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-foreground font-medium truncate">{cat.nameAr}</p>
                              <p className="text-xs text-muted-foreground">{cat.productCount} منتج</p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </div>

          <Link href="/" className="justify-self-center">
            <img src="/logo.svg" alt="شال SHAL" className="h-11 md:h-16 w-auto" />
          </Link>

          <div className="flex items-center gap-0.5 md:gap-1 justify-self-end">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={cn(
                'p-2.5 rounded-xl transition-colors',
                searchOpen ? 'bg-secondary/60 text-foreground' : 'hover:bg-secondary/60 text-muted-foreground hover:text-foreground'
              )}
              aria-label="بحث"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <Link
              href="/wishlist"
              className="relative p-2.5 hover:bg-secondary/60 rounded-xl transition-colors hidden md:block text-muted-foreground hover:text-foreground"
              aria-label="المفضلة"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 -right-0.5 w-[17px] h-[17px] rounded-full bg-accent text-[9px] font-semibold flex items-center justify-center text-accent-foreground shadow-sm">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              className="relative p-2.5 hover:bg-secondary/60 rounded-xl transition-colors text-muted-foreground hover:text-foreground"
              aria-label="السلة"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 -right-0.5 w-[17px] h-[17px] rounded-full bg-accent text-[9px] font-semibold flex items-center justify-center text-accent-foreground shadow-sm">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              className="p-2.5 hover:bg-secondary/60 rounded-xl transition-colors hidden md:block text-muted-foreground hover:text-foreground"
              aria-label="حسابي"
            >
              <User className="w-[18px] h-[18px]" />
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="border-t border-border/50 overflow-hidden"
            >
              <div className="container py-4">
                <SearchBar />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden flex flex-col bg-background"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <img src="/logo.svg" alt="شال SHAL" className="h-10 w-auto" />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-secondary/60 transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <nav className="flex flex-col gap-1.5 mb-8">
                <p className="px-4 text-[11px] text-muted-foreground tracking-widest mb-2">القائمة الرئيسية</p>
                {[
                  { href: '/', label: 'الرئيسية', icon: Home },
                  { href: '/shop', label: 'تسوق', icon: ShoppingBag },
                  { href: '/categories', label: 'التصنيفات', icon: Grid3X3 },
                  { href: '/about', label: 'قصتنا', icon: Heart },
                  { href: '/contact', label: 'اتصل بنا', icon: Phone },
                ].map(({ href, label, icon: Icon }) => {
                  const isActive = pathname === href
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3.5 px-4 py-3.5 text-base rounded-2xl transition-all',
                        isActive
                          ? 'text-primary font-medium bg-primary/5 shadow-sm'
                          : 'text-foreground hover:bg-secondary/60 active:scale-[0.98]'
                      )}
                    >
                      <span className={cn(
                        'w-9 h-9 rounded-xl flex items-center justify-center transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary/80 text-muted-foreground'
                      )}>
                        <Icon className="w-[18px] h-[18px]" />
                      </span>
                      <span>{label}</span>
                      {isActive && (
                        <span className="mr-auto w-1.5 h-1.5 rounded-full bg-accent" />
                      )}
                    </Link>
                  )
                })}
              </nav>

              <div className="mb-8">
                <button
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="flex items-center justify-between w-full px-4 py-2 mb-2"
                >
                  <p className="text-[11px] text-muted-foreground tracking-widest">التصنيفات</p>
                  <ChevronDown className={cn('w-3.5 h-3.5 text-muted-foreground transition-transform duration-200', categoriesOpen && 'rotate-180')} />
                </button>
                <AnimatePresence initial={false}>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-0.5 px-2">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/shop?category=${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-3 text-sm rounded-xl hover:bg-secondary/60 transition-colors active:scale-[0.98]"
                          >
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center text-[11px] font-medium text-primary shrink-0">
                              {cat.nameAr.slice(0, 2)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-foreground truncate font-medium">{cat.nameAr}</p>
                              <p className="text-[11px] text-muted-foreground">{cat.productCount} منتج</p>
                            </div>
                            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground -rotate-90 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="shrink-0 border-t border-border/50 bg-background/95 backdrop-blur-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-secondary/60 hover:bg-secondary active:scale-[0.98] transition-all text-sm font-medium"
                >
                  <Heart className="w-[18px] h-[18px]" />
                  <span>المفضلة</span>
                  {wishlistCount > 0 && (
                    <span className="bg-accent text-accent-foreground text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                      {wishlistCount > 99 ? '99+' : wishlistCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all text-sm font-medium shadow-sm"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" />
                  <span>السلة</span>
                  {cartCount > 0 && (
                    <span className="bg-accent text-accent-foreground text-[10px] font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-secondary/60 hover:bg-secondary active:scale-[0.98] transition-all text-sm font-medium"
                >
                  <User className="w-[18px] h-[18px]" />
                  <span>حسابي</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
