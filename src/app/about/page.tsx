'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft, Award, Heart, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Breadcrumb } from '@/components/shared/Breadcrumb'

const values = [
  {
    icon: Award,
    title: 'حرفية ممتازة',
    description: 'كل شال يصنع بدقة متناهية على أيدي حرفيين مهرة في الكويت',
  },
  {
    icon: Heart,
    title: 'شغف بالتراث',
    description: 'نحتفي بالتراث الكويتي من خلال تصاميم تجمع بين الأصالة والحداثة',
  },
  {
    icon: Leaf,
    title: 'استدامة',
    description: 'نستخدم مواد طبيعية ومستدامة في جميع منتجاتنا',
  },
]

export default function AboutPage() {
  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'قصتنا' }]} />
      </div>

      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">قصتنا</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight mb-6">
              حيث يلتقي التراث بالأناقة العصرية
            </h1>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                انطلقت شال من حب التراث الكويتي الأصيل ورغبة في إحياء فن صناعة الشالات التقليدية
                بلمسة عصرية. نحن نؤمن بأن الشال ليس مجرد إكسسوار، بل هو قطعة تراثية تحكي قصة.
              </p>
              <p>
                كل شال في مجموعتنا يصنع يدوياً بعناية فائقة، باستخدام أجود الخامات الطبيعية
                المستوردة من أفضل المناشئ حول العالم. من كشمير التبت إلى حرير الصين، نختار
                بعناية كل خامة لضمان أعلى مستويات الجودة.
              </p>
              <p>
                نتعاون مع أمهر الحرفيين في الكويت والعالم العربي لنقدم لك قطعاً فريدة تجمع
                بين الأصالة والحداثة، لترتديها بفخر في كل مناسبة.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/products/shal-3.png"
              alt="حرفية شال"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-8"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-16"
        >
          <Image
            src="/images/banners/slider-9.jpg"
            alt="الحرفية اليدوية"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent flex items-center">
            <div className="p-8 md:p-14 max-w-lg">
              <h2 className="text-2xl md:text-3xl lg:text-4xl text-white font-light mb-4">
                الحرفية الكويتية
              </h2>
              <p className="text-white/70 text-sm md:text-base font-light mb-6">
                نفتخر بأن جميع منتجاتنا تصنع بأيدٍ كويتية ماهرة، حفاظاً على تراثنا العريق
              </p>
              <Link href="/shop">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full h-12 px-8">
                  تسوق الآن <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
