'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { banners } from '@/data/banners'

export function EditorialBanner() {
  const editorial = banners.find((b) => b.isEditorial)
  if (!editorial) return null

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[21/9] rounded-2xl overflow-hidden"
        >
          <Image
            src={editorial.image}
            alt={editorial.titleAr}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
          <div className="relative h-full flex items-center p-8 md:p-14">
            <div className="max-w-lg">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light leading-tight mb-4">
                {editorial.titleAr}
              </h2>
              <p className="text-white/70 text-sm md:text-base font-light mb-6 max-w-md">
                {editorial.descriptionAr}
              </p>
              <Link href={editorial.link}>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full h-12 px-8">
                  {editorial.buttonTextAr}
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
