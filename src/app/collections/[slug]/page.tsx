'use client'

import { use, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft, Package } from 'lucide-react'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { ProductCard } from '@/components/shared/ProductCard'
import { collections } from '@/data/collections'
import { products } from '@/data/products'

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const collection = collections.find((c) => c.slug === slug)

  const collectionProducts = useMemo(
    () => collection ? products.filter((p) => collection.products.includes(p.id)) : [],
    [collection]
  )

  if (!collection) {
    return (
      <div className="container py-20 text-center">
        <div className="max-w-md mx-auto">
          <Package className="w-16 h-16 text-muted-foreground/40 mx-auto mb-6" />
          <h1 className="text-2xl font-light mb-3">المجموعة غير موجودة</h1>
          <p className="text-sm text-muted-foreground mb-8">
            لم نتمكن من العثور على المجموعة التي تبحث عنها
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            العودة إلى المتجر
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'المجموعات', href: '/shop' },
            { label: collection.nameAr },
          ]}
        />
      </div>

      <div className="relative aspect-[21/8] rounded-none overflow-hidden mb-12">
        <Image
          src={collection.image}
          alt={collection.nameAr}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <div className="max-w-xl mr-auto">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-accent/90 text-sm font-medium tracking-widest uppercase mb-3"
              >
                مجموعة
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-3"
              >
                {collection.nameAr}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/70 text-sm md:text-base font-light max-w-lg leading-relaxed"
              >
                {collection.descriptionAr}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-white/50 text-xs mt-4"
              >
                {collectionProducts.length} منتج
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {collectionProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <p className="text-muted-foreground">لا توجد منتجات في هذه المجموعة بعد</p>
          </div>
        )}
      </div>
    </div>
  )
}
