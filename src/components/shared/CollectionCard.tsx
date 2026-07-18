'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Collection } from '@/types'

interface CollectionCardProps {
  collection: Collection
  index?: number
  className?: string
}

export function CollectionCard({ collection, index = 0, className }: CollectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={cn('group relative overflow-hidden rounded-2xl aspect-[16/9] md:aspect-[21/9]', className)}
    >
      <Link href={`/collections/${collection.slug}`} className="block absolute inset-0">
        <Image
          src={collection.image}
          alt={collection.nameAr}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-black/20 to-transparent" />
        <div className="absolute bottom-0 right-0 left-0 p-6 md:p-10 lg:p-14">
          <div className="max-w-lg mr-auto">
            <h3 className="text-white text-2xl md:text-3xl lg:text-4xl font-light mb-2">{collection.nameAr}</h3>
            <p className="text-white/70 text-sm md:text-base font-light mb-4 line-clamp-2">{collection.descriptionAr}</p>
            <span className="inline-flex items-center gap-1 text-accent text-sm font-medium group-hover:gap-3 transition-all">
              اكتشف المجموعة <ArrowLeft className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
