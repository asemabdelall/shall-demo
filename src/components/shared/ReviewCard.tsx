'use client'

import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { Review } from '@/types'

interface ReviewCardProps {
  review: Review
  index?: number
  className?: string
}

export function ReviewCard({ review, index = 0, className }: ReviewCardProps) {
  const initials = review.userName.slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        'bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col',
        className
      )}
    >
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'w-4 h-4',
              i < Math.floor(review.rating) ? 'fill-accent text-accent' : 'fill-muted text-muted'
            )}
          />
        ))}
      </div>
      <p className="text-sm text-foreground/80 font-light leading-relaxed mb-4 line-clamp-3">
        {review.content}
      </p>
      <div className="flex items-center gap-3 mt-auto">
        <Avatar className="w-10 h-10 border border-border">
          <AvatarFallback className="bg-secondary text-foreground text-xs">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{review.userName}</p>
          <p className="text-xs text-muted-foreground">{review.date}</p>
        </div>
      </div>
    </motion.div>
  )
}
