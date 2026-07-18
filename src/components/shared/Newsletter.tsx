'use client'

import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Mail } from 'lucide-react'

export function Newsletter() {
  return (
    <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full border border-white" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full border border-white" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="container max-w-2xl mx-auto text-center relative z-10"
      >
        <Mail className="w-8 h-8 mx-auto mb-6 text-accent" />
        <h2 className="text-3xl md:text-4xl font-light text-primary-foreground mb-3">
          انضم إلى النشرة البريدية
        </h2>
        <p className="text-primary-foreground/70 text-sm md:text-base font-light mb-8 max-w-md mx-auto">
          احصل على أولوية الوصول إلى المجموعات الجديدة والعروض الحصرية
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="بريدك الإلكتروني"
            className="flex-1 h-12 bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/50 rounded-xl"
          />
          <Button className="h-12 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl px-6">
            اشتراك
            <ArrowLeft className="w-4 h-4 mr-2" />
          </Button>
        </div>
        <p className="text-primary-foreground/50 text-xs mt-4">
          لن نشارك بريدك الإلكتروني مع أي طرف ثالث
        </p>
      </motion.div>
    </section>
  )
}
