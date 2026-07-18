'use client'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { CategoryCard } from '@/components/shared/CategoryCard'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { categories } from '@/data/categories'

export default function CategoriesPage() {
  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'التصنيفات' }]} />
        <SectionHeader
          title="التصنيفات"
          subtitle="تصفح مجموعتنا الواسعة من الشالات الفاخرة المصنوعة يدوياً"
          align="start"
          className="mb-0"
        />
      </div>

      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
