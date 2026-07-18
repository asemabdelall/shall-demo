import { Hero } from '@/components/home/Hero'
import { FeaturedCollections } from '@/components/home/FeaturedCollections'
import { CategoriesShowcase } from '@/components/home/CategoriesShowcase'
import { NewArrivals } from '@/components/home/NewArrivals'
import { BestSellers } from '@/components/home/BestSellers'
import { LimitedEdition } from '@/components/home/LimitedEdition'
import { EditorialBanner } from '@/components/home/EditorialBanner'
import { InstagramSection } from '@/components/home/InstagramSection'
import { Testimonials } from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <CategoriesShowcase />
      <NewArrivals />
      <BestSellers />
      <LimitedEdition />
      <EditorialBanner />
      <Testimonials />
      <InstagramSection />
    </>
  )
}
