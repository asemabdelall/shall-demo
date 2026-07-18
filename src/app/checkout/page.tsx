'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import { Check, ArrowLeft, CreditCard, Package, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Breadcrumb } from '@/components/shared/Breadcrumb'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'

type CheckoutStep = 'shipping' | 'payment' | 'review' | 'success'

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const [step, setStep] = useState<CheckoutStep>('shipping')

  const shipping = subtotal >= 50 ? 0 : 5
  const total = subtotal + shipping

  const handlePlaceOrder = () => {
    setStep('success')
    clearCart()
  }

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-light mb-4">سلتك فارغة</h1>
        <Link href="/shop" className="text-accent">
          ابدأ التسوق
        </Link>
      </div>
    )
  }

  if (step === 'success') {
    return (
      <div className="container py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-light mb-3">تم تأكيد الطلب!</h1>
          <p className="text-muted-foreground text-sm mb-2">رقم الطلب: #SHAL-{Date.now().toString().slice(-6)}</p>
          <p className="text-muted-foreground text-sm mb-8">
            تم إرسال تأكيد الطلب إلى بريدك الإلكتروني
          </p>
          <div className="bg-secondary/50 rounded-2xl p-6 mb-8 text-right">
            <h3 className="font-medium mb-3">تفاصيل الطلب</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">حالة الطلب</span>
                <span className="text-green-600 font-medium">قيد التجهيز</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">وقت التوصيل المتوقع</span>
                <span>3-5 أيام عمل</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">الإجمالي</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
          <Link href="/shop">
            <Button className="rounded-full px-8 bg-primary hover:bg-primary/90">
              متابعة التسوق
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pb-20">
      <div className="container pt-8 pb-4">
        <Breadcrumb
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'سلة التسوق', href: '/cart' },
            { label: 'إتمام الطلب' },
          ]}
        />
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-light mb-8">إتمام الطلب</h1>
      </div>

      <div className="container">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              {(['shipping', 'payment', 'review'] as CheckoutStep[]).map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                      step === s
                        ? 'bg-primary text-primary-foreground'
                        : step === 'payment' || step === 'review'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-secondary text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className="text-xs hidden md:block text-muted-foreground">
                    {s === 'shipping' ? 'الشحن' : s === 'payment' ? 'الدفع' : 'المراجعة'}
                  </span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 'shipping' && (
                <motion.div key="shipping" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="w-5 h-5" />
                    <h2 className="text-lg font-medium">عنوان الشحن</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">الاسم الكامل</label>
                        <Input defaultValue="عبدالله العتيبي" className="rounded-xl" />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">رقم الجوال</label>
                        <Input defaultValue="+965 9999 9999" className="rounded-xl" />
                      </div>
                    </div>
                    <Input defaultValue="الكويت" className="rounded-xl" />
                    <div className="grid grid-cols-2 gap-4">
                      <Input defaultValue="مدينة الكويت" className="rounded-xl" />
                      <Input defaultValue="السالمية" className="rounded-xl" />
                    </div>
                    <Input defaultValue="شارع الخليج العربي، بناية ١٢٣" className="rounded-xl" />
                    <Button onClick={() => setStep('payment')} className="rounded-xl bg-primary hover:bg-primary/90 h-12">
                      متابعة للدفع <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="w-5 h-5" />
                    <h2 className="text-lg font-medium">طريقة الدفع</h2>
                  </div>
                  <div className="space-y-4">
                    {['بطاقة ائتمان', 'كي نت', 'الدفع عند الاستلام'].map((method) => (
                      <label key={method} className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-secondary transition-colors">
                        <input type="radio" name="payment" defaultChecked={method === 'بطاقة ائتمان'} className="accent-primary" />
                        <span className="text-sm">{method}</span>
                      </label>
                    ))}
                    <div className="mt-4 space-y-3">
                      <Input placeholder="رقم البطاقة" className="rounded-xl" />
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="تاريخ الانتهاء" className="rounded-xl" />
                        <Input placeholder="CVV" className="rounded-xl" />
                      </div>
                    </div>
                    <Button onClick={() => setStep('review')} className="rounded-xl bg-primary hover:bg-primary/90 h-12">
                      مراجعة الطلب <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div key="review" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <Package className="w-5 h-5" />
                    <h2 className="text-lg font-medium">مراجعة الطلب</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <h3 className="text-sm font-medium mb-2">منتجاتك</h3>
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm py-2">
                          <span className="text-muted-foreground">
                            {item.product.nameAr} × {item.quantity}
                          </span>
                          <span>{formatPrice(item.product.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <h3 className="text-sm font-medium mb-2">عنوان الشحن</h3>
                      <p className="text-sm text-muted-foreground">
                        عبدالله العتيبي - +965 9999 9999
                        <br />
                        شارع الخليج العربي، السالمية، مدينة الكويت
                      </p>
                    </div>
                    <Button onClick={handlePlaceOrder} className="w-full rounded-xl bg-primary hover:bg-primary/90 h-12">
                      تأكيد الطلب {formatPrice(total)} <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-medium mb-4">ملخص الطلب</h3>
              <div className="space-y-3 text-sm">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-muted-foreground line-clamp-1">{item.product.nameAr} × {item.quantity}</span>
                    <span className="shrink-0">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">المجموع</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الشحن</span>
                  <span>{shipping === 0 ? 'مجاني' : formatPrice(shipping)}</span>
                </div>
              </div>
              <Separator className="mb-4" />
              <div className="flex justify-between font-medium text-lg">
                <span>الإجمالي</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
