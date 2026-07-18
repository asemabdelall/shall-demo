'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'center' | 'start'
  className?: string
}

export function SectionHeader({ title, subtitle, align = 'center', className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'max-w-xl mb-12',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-foreground mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
