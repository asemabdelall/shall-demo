'use client'

import { SectionHeader } from '@/components/shared/SectionHeader'
import { ReviewCard } from '@/components/shared/ReviewCard'
import { reviews } from '@/data/reviews'

export function Testimonials() {
  const featuredReviews = reviews.slice(0, 4)

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          title="ماذا يقولون عنا"
          subtitle="آراء عملائنا المميزين"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredReviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
