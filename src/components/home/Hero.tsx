'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { banners } from '@/data/banners'

export function Hero() {
  const [current, setCurrent] = useState(0)
  const heroBanners = banners.filter((b) => !b.isEditorial)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroBanners.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [heroBanners.length])

  return (
    <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <Image
            src={heroBanners[current].image}
            alt={heroBanners[current].titleAr}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative h-full container flex items-center">
        <div className="max-w-lg mr-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-accent text-sm md:text-base font-medium tracking-widest uppercase mb-4">
                {heroBanners[current].subtitleAr}
              </p>
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-6">
                {heroBanners[current].titleAr}
              </h1>
              <p className="text-white/70 text-sm md:text-base font-light leading-relaxed mb-8 max-w-md">
                {heroBanners[current].descriptionAr}
              </p>
              <Link href={heroBanners[current].link}>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full h-12 px-8 text-sm">
                  {heroBanners[current].buttonTextAr}
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {heroBanners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current ? 'w-8 bg-accent' : 'w-4 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
