
import { Hero } from '@/components/sections/hero';
import { FeaturedProducts } from '@/components/sections/featured-products';
import { CategoriesSection } from '@/components/sections/categories-section';
import { VideoSection } from '@/components/sections/video-section';
import { BenefitsSection } from '@/components/sections/benefits-section';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CategoriesSection />
      <VideoSection />
      <BenefitsSection />
    </>
  );
}
