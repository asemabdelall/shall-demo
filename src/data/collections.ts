import { Collection } from '@/types'

export const collections: Collection[] = [
  {
    id: 'col-1',
    slug: 'royal-legacy',
    name: 'Royal Legacy',
    nameAr: 'الإرث الملكي',
    description: 'Inspired by the rich heritage of Gulf royalty, each piece tells a story of tradition and honour.',
    descriptionAr: 'مستوحاة من التراث الغني للعائلات الحاكمة في الخليج، كل قطعة تروي قصة من التقاليد والفخار.',
    image: '/images/banners/slider-1.jpg',
    products: ['prod-1', 'prod-3', 'prod-5'],
  },
  {
    id: 'col-2',
    slug: 'modern-elegance',
    name: 'Modern Elegance',
    nameAr: 'الأناقة العصرية',
    description: 'Contemporary designs that blend traditional craftsmanship with modern aesthetics.',
    descriptionAr: 'تصاميم عصرية تمزج بين الحرفية التقليدية والجماليات الحديثة.',
    image: '/images/banners/slider-2.jpg',
    products: ['prod-2', 'prod-4', 'prod-6'],
  },
  {
    id: 'col-3',
    slug: 'desert-sands',
    name: 'Desert Sands',
    nameAr: 'رمال الصحراء',
    description: 'Earthy tones and textures inspired by the beautiful Kuwaiti desert landscape.',
    descriptionAr: 'ألوان وقوام ترابية مستوحاة من جمال المناظر الطبيعية الصحراوية الكويتية.',
    image: '/images/banners/slider-3.jpg',
    products: ['prod-7', 'prod-8', 'prod-9'],
  },
  {
    id: 'col-4',
    slug: 'golden-hour',
    name: 'Golden Hour',
    nameAr: 'الساعة الذهبية',
    description: 'Luxurious pieces featuring our signature gold accents, perfect for special moments.',
    descriptionAr: 'قطع فاخرة تتميز بلمساتنا الذهبية المميزة، مثالية للحظات الخاصة.',
    image: '/images/banners/slider-4.jpg',
    products: ['prod-10', 'prod-11', 'prod-12'],
  },
]
