'use client'

import { useState, useMemo } from 'react'
import { SlidersHorizontal } from 'lucide-react'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { SearchBar } from '@/components/shared/SearchBar'
import { FilterSidebar } from '@/components/shared/FilterSidebar'
import { ProductCard } from '@/components/shared/ProductCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import type { FilterState, SortOption } from '@/types'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'السعر: من الأقل إلى الأعلى' },
  { value: 'price-desc', label: 'السعر: من الأعلى إلى الأقل' },
  { value: 'rating', label: 'التقييم' },
  { value: 'popular', label: 'الأكثر مبيعاً' },
]

const allColors = [
  { name: 'Black', nameAr: 'أسود', hex: '#1A1A1A' },
  { name: 'White', nameAr: 'أبيض', hex: '#FFFFFF' },
  { name: 'Navy', nameAr: 'كحلي', hex: '#1B2A4A' },
  { name: 'Burgundy', nameAr: 'نبيذي', hex: '#800020' },
  { name: 'Gold', nameAr: 'ذهبي', hex: '#C8A44D' },
  { name: 'Beige', nameAr: 'بيج', hex: '#D4C5A9' },
]

const allSizes = ['One Size', 'Plus Size']

const ITEMS_PER_PAGE = 8

export default function ShopPage() {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 1000],
    colors: [],
    sizes: [],
    rating: null,
    sortBy: 'newest',
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.nameAr.includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.category.nameAr.includes(q)
      )
    }

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category.slug))
    }

    if (filters.colors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => filters.colors.includes(c.hex)))
    }

    if (filters.sizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)))
    }

    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return result
  }, [filters, searchQuery])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(0, currentPage * ITEMS_PER_PAGE)

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'تسوق' }]} />
        <SectionHeader
          title="تسوق الشالات"
          subtitle="اكتشف مجموعتنا المختارة من أفخم الشالات المصنوعة يدوياً"
          align="start"
          className="mb-6"
        />
        <SearchBar
          onSearch={setSearchQuery}
          className="max-w-lg mb-6"
          placeholder="ابحث عن شالك المثالي..."
        />
        <Separator />
      </div>

      <div className="container flex gap-8">
        <FilterSidebar
          filters={filters}
          onFilterChange={(f) => {
            setFilters(f)
            setCurrentPage(1)
          }}
          categories={categories.map((c) => ({ slug: c.slug, nameAr: c.nameAr }))}
          availableColors={allColors}
          availableSizes={allSizes}
          sortOptions={sortOptions}
          priceRange={[0, 1000]}
          mobileOpen={mobileFilterOpen}
          onMobileOpenChange={setMobileFilterOpen}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} منتج
            </p>
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-1.5 text-sm text-foreground"
            >
              <SlidersHorizontal className="w-4 h-4" />
              تصفية
            </button>
            <div className="hidden md:flex items-center gap-2">
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({ ...filters, sortBy: e.target.value as SortOption })
                }
                className="text-sm bg-transparent border border-border rounded-lg px-3 py-2"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <EmptyState type="search" />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && paginatedProducts.length < filteredProducts.length && (
                <div className="text-center mt-10">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage((p) => p + 1)}
                    className="rounded-full px-8"
                  >
                    عرض المزيد
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
