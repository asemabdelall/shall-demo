'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Camera, ArrowLeft } from 'lucide-react'
import { SectionHeader } from '@/components/shared/SectionHeader'

const instagramPosts = [
  { src: '/images/products/shal-4.png', likes: '2,847' },
  { src: '/images/products/shal-7.png', likes: '1,923' },
  { src: '/images/banners/slider-10.jpg', likes: '3,456' },
  { src: '/images/products/shal-10.jpg', likes: '2,134' },
  { src: '/images/products/shal-15.png', likes: '1,567' },
  { src: '/images/products/shal-20.png', likes: '4,221' },
]

export function InstagramSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <SectionHeader
          title="تابعنا على إنستغرام"
          subtitle="@shal.kuwait — شارك إطلالتك مع شالك المفضل"
        />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {instagramPosts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative aspect-square overflow-hidden rounded-lg group"
            >
              <Image
                src={post.src}
                alt={`Instagram post ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 33vw, 16vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <Camera className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="https://instagram.com"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors font-medium"
          >
            متابعة على إنستغرام <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
