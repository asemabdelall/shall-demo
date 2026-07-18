'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Category } from '@/types'

interface CategoryCardProps {
  category: Category
  index?: number
  className?: string
}

export function CategoryCard({ category, index = 0, className }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn('group', className)}
    >
      <Link href={`/shop?category=${category.slug}`} className="block relative aspect-[4/5] overflow-hidden rounded-xl">
        <Image
          src={category.image}
          alt={category.nameAr}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white text-lg md:text-xl font-medium mb-1">{category.nameAr}</h3>
          <p className="text-white/70 text-xs md:text-sm mb-3">{category.name}</p>
          <div className="flex items-center gap-1 text-white/80 text-xs group-hover:text-accent transition-colors">
            <span>{category.productCount} منتج</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
