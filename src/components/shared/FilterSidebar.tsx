'use client'

import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { FilterState, SortOption } from '@/types'

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  categories: { slug: string; nameAr: string }[]
  availableColors: { name: string; nameAr: string; hex: string }[]
  availableSizes: string[]
  priceRange: [number, number]
  sortOptions: { value: SortOption; label: string }[]
  className?: string
  mobileOpen?: boolean
  onMobileOpenChange?: (open: boolean) => void
}

export function FilterSidebar({
  filters,
  onFilterChange,
  categories,
  availableColors,
  availableSizes,
  sortOptions,
  className,
  mobileOpen,
  onMobileOpenChange,
}: FilterSidebarProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const isOpen = mobileOpen ?? internalOpen
  const setIsOpen = onMobileOpenChange ?? setInternalOpen

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({ ...filters, [key]: value })
  }

  const toggleArrayFilter = (key: 'categories' | 'colors' | 'sizes', value: string) => {
    const arr = filters[key]
    const updated = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
    updateFilter(key, updated)
  }

  const clearFilters = () => {
    onFilterChange({
      categories: [],
      priceRange: [0, 1000],
      colors: [],
      sizes: [],
      rating: null,
      sortBy: 'newest',
    })
  }

  const hasActiveFilters =
    filters.categories.length > 0 || filters.colors.length > 0 || filters.sizes.length > 0 || filters.rating !== null

  const filterContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-sm uppercase tracking-wider">تصفية</h3>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-foreground">
            إعادة تعيين
          </button>
        )}
      </div>

      <Separator />

      <div>
        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">الترتيب</h4>
        <div className="space-y-2">
          {sortOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="sort"
                checked={filters.sortBy === option.value}
                onChange={() => updateFilter('sortBy', option.value)}
                className="accent-primary"
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">التصنيف</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.slug)}
                onChange={() => toggleArrayFilter('categories', cat.slug)}
                className="accent-primary"
              />
              {cat.nameAr}
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">اللون</h4>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((color) => (
            <button
              key={color.hex}
              onClick={() => toggleArrayFilter('colors', color.hex)}
              className={cn(
                'w-8 h-8 rounded-full border-2 transition-all',
                filters.colors.includes(color.hex)
                  ? 'border-foreground scale-110'
                  : 'border-transparent hover:scale-110'
              )}
              style={{ backgroundColor: color.hex }}
              title={color.nameAr}
            />
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">المقاس</h4>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleArrayFilter('sizes', size)}
              className={cn(
                'px-3 py-1.5 text-xs rounded-lg border transition-all',
                filters.sizes.includes(size)
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-transparent text-muted-foreground border-border hover:border-foreground'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <div className={cn('hidden md:block w-64 shrink-0', className)}>{filterContent}</div>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
          <div className="absolute top-0 bottom-0 right-0 w-80 max-w-[85vw] bg-background p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-medium">تصفية</h3>
              <button onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}
    </>
  )
}
