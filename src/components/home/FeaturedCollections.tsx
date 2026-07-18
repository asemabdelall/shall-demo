'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { CollectionCard } from '@/components/shared/CollectionCard'
import { collections } from '@/data/collections'

export function FeaturedCollections() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          title="مجموعاتنا"
          subtitle="اكتشف تشكيلاتنا الحصرية التي تجمع بين التراث والأناقة العصرية"
        />
        <div className="space-y-6">
          {collections.slice(0, 2).map((collection, i) => (
            <CollectionCard key={collection.id} collection={collection} index={i} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors font-medium"
          >
            اكتشف جميع المجموعات <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
