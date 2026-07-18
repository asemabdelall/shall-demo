'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Phone, MapPin, Clock, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Breadcrumb } from '@/components/shared/Breadcrumb'

const contactInfo = [
  { icon: MapPin, label: 'العنوان', value: 'مدينة الكويت، السالمية، شارع الخليج العربي' },
  { icon: Phone, label: 'الهاتف', value: '+965 1234 5678' },
  { icon: Mail, label: 'البريد الإلكتروني', value: 'hello@shal.com.kw' },
  { icon: Clock, label: 'ساعات العمل', value: 'السبت - الخميس: ١٠:٠٠ صباحاً - ١٠:٠٠ مساءً' },
]

const faqs = [
  {
    q: 'ما هي مدة التوصيل؟',
    a: 'مدة التوصيل داخل الكويت من ٢-٥ أيام عمل. للطلبات الدولية، يرجى التواصل معنا.',
  },
  {
    q: 'هل يمكن إرجاع المنتج؟',
    a: 'نعم، يمكن إرجاع المنتج خلال ١٤ يوماً من تاريخ الاستلام بشرط أن يكون بحالته الأصلية.',
  },
  {
    q: 'هل الشحن مجاني؟',
    a: 'نعم، الشحن مجاني للطلبات التي تزيد قيمتها عن ٥٠ دينار كويتي.',
  },
  {
    q: 'هل المنتجات أصلية ١٠٠٪؟',
    a: 'جميع منتجاتنا مصنوعة من أجود الخامات الطبيعية ومضمونة ١٠٠٪.',
  },
]

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb items={[{ label: 'الرئيسية', href: '/' }, { label: 'اتصل بنا' }]} />
      </div>

      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-4">اتصل بنا</p>
            <h1 className="text-3xl md:text-4xl font-light mb-4">نحن هنا لمساعدتك</h1>
            <p className="text-sm text-muted-foreground mb-8">
              تواصل معنا لأي استفسار أو مساعدة، فريقنا سعيد بخدمتك
            </p>
            <div className="space-y-6 mb-8">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                    <p className="text-sm text-foreground">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-6 md:p-8"
          >
            <h2 className="text-lg font-medium mb-6">أرسل رسالة</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">الاسم</label>
                  <Input placeholder="اسمك" className="rounded-xl" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">البريد الإلكتروني</label>
                  <Input type="email" placeholder="بريدك الإلكتروني" className="rounded-xl" />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">الموضوع</label>
                <Input placeholder="موضوع الرسالة" className="rounded-xl" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">الرسالة</label>
                <textarea className="w-full min-h-[120px] rounded-xl border border-input bg-background px-4 py-3 text-sm resize-none" placeholder="رسالتك..." />
              </div>
              <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 h-12">
                إرسال الرسالة
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-light text-center mb-8">الأسئلة الشائعة</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-sm text-right hover:bg-secondary transition-colors"
                >
                  <span className="font-medium">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
