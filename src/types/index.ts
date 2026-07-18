export interface Product {
  id: string
  slug: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  price: number
  oldPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  images: string[]
  category: Category
  colors: ProductColor[]
  sizes: string[]
  material: string
  materialAr: string
  features: string[]
  featuresAr: string[]
  isNew: boolean
  isBestSeller: boolean
  isLimitedEdition: boolean
  createdAt: string
}

export interface ProductColor {
  name: string
  nameAr: string
  hex: string
  image?: string
}

export interface Category {
  id: string
  slug: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  image: string
  productCount: number
}

export interface Collection {
  id: string
  slug: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  image: string
  products: string[]
}

export interface Review {
  id: string
  productId: string
  userName: string
  rating: number
  title: string
  titleAr?: string
  content: string
  contentAr?: string
  date: string
  avatar?: string
}

export interface Banner {
  id: string
  title: string
  titleAr: string
  subtitle: string
  subtitleAr: string
  description: string
  descriptionAr: string
  image: string
  link: string
  buttonText: string
  buttonTextAr: string
  isEditorial: boolean
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  color: ProductColor
  size: string
}

export interface WishlistItem {
  id: string
  product: Product
  addedAt: string
}

export interface Address {
  id: string
  label: string
  labelAr: string
  fullName: string
  fullNameAr: string
  phone: string
  street: string
  streetAr: string
  city: string
  cityAr: string
  state: string
  stateAr: string
  zip: string
  country: string
  countryAr: string
  isDefault: boolean
}

export interface Order {
  id: string
  date: string
  status: OrderStatus
  items: CartItem[]
  total: number
  shipping: number
  discount: number
  address: Address
  trackingNumber?: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface FilterState {
  categories: string[]
  priceRange: [number, number]
  colors: string[]
  sizes: string[]
  rating: number | null
  sortBy: SortOption
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'popular'
