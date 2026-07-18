'use client'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { CategoryCard } from '@/components/shared/CategoryCard'
import { categories } from '@/data/categories'

export function CategoriesShowcase() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <SectionHeader
          title="التصنيفات"
          subtitle="تصفح مجموعتنا الواسعة من الشالات الفاخرة"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
