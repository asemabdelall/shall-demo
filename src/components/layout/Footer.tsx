'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { Camera, AtSign, Play } from 'lucide-react'
import { Newsletter } from '@/components/shared/Newsletter'

const footerLinks = [
  {
    title: 'تسوق',
    links: [
      { label: 'شالات كشمير', href: '/shop?category=kashmir' },
      { label: 'شالات حرير', href: '/shop?category=silk' },
      { label: 'شالات مطرزة', href: '/shop?category=embroidered' },
      { label: 'المجموعة الشتوية', href: '/shop?category=winter' },
      { label: 'إصدار محدود', href: '/shop' },
    ],
  },
  {
    title: 'الشركة',
    links: [
      { label: 'قصتنا', href: '/about' },
      { label: 'اتصل بنا', href: '/contact' },
      { label: 'الوظائف', href: '#' },
      { label: 'مدونتنا', href: '#' },
    ],
  },
  {
    title: 'الدعم',
    links: [
      { label: 'الشحن والتوصيل', href: '#' },
      { label: 'الإرجاع والاستبدال', href: '#' },
      { label: 'الأسئلة الشائعة', href: '/contact' },
      { label: 'مقاسات الشالات', href: '#' },
    ],
  },
  {
    title: 'السياسات',
    links: [
      { label: 'سياسة الخصوصية', href: '#' },
      { label: 'سياسة الاستخدام', href: '#' },
      { label: 'الشروط والأحكام', href: '#' },
    ],
  },
]

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: AtSign, href: '#', label: 'Twitter' },
  { icon: Play, href: '#', label: 'Youtube' },
]

export function Footer() {

  return (
    <footer className="bg-foreground text-background">
      <Newsletter />
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
          <Link href="/" className="block mb-4">
            <img src="/logo.svg" alt="شال SHAL" className="h-12 w-auto brightness-0 invert" />
          </Link>
            <p className="text-white/50 text-sm font-light leading-relaxed mb-6 max-w-xs">
              شالات فاخرة مصنوعة يدوياً في الكويت. نجمع بين التراث الأصيل والأناقة العصرية.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs uppercase tracking-wider text-white/50 mb-4 font-medium">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} شال SHAL. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-white/30">
            صُنع في الكويت بحب
          </p>
        </div>
      </div>

    </footer>
  )
}
