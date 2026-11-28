import type { Metadata } from 'next'
import { HeroSection } from '@frontend/components/hero/HeroSection'
import { AtelierRibbon } from '@frontend/components/home/AtelierRibbon'
import { CategoryShowcase } from '@frontend/components/home/CategoryShowcase'
import { SectionHeader } from '@frontend/components/home/SectionHeader'
import { Bottle3DShowcase } from '@frontend/components/home/Bottle3DShowcase'
import { PromoBanner } from '@frontend/components/home/PromoBanner'
import { AtelierStory } from '@frontend/components/home/AtelierStory'
import { ProductGrid } from '@frontend/components/product/ProductGrid'
import { getProducts } from '@backend/services/product.service'

export const metadata: Metadata = {
  title: 'Zafiro Scents — Artisanal Luxury Fragrances',
  description:
    'Discover Zafiro Scents — handcrafted luxury perfumes for men, women, and beyond. Rare ingredients, quiet confidence.',
}

async function getFeaturedProducts() {
  const data = await getProducts({ featured: true, limit: 8 })
  return data.products
}

async function getNewArrivals() {
  const data = await getProducts({ sort: 'newest', limit: 4 })
  return data.products
}

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([
    getFeaturedProducts(),
    getNewArrivals(),
  ])

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-[var(--accent)] text-[var(--bg)] px-4 py-2 rounded-sm text-sm font-medium"
      >
        Skip to content
      </a>

      {/* Framed Editorial Hero + Interactive Signature Rail */}
      <HeroSection />

      {/* Subtle Atelier Craftsmanship Ribbon */}
      <AtelierRibbon />

      {/* Curated Category Triptych (Men / Women / Unisex) */}
      <CategoryShowcase />

      {/* New Arrivals */}
      <section
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24"
        aria-labelledby="new-arrivals-heading"
      >
        <SectionHeader
          id="new-arrivals-heading"
          eyebrow="Just Poured"
          title="New Arrivals"
          subtitle="Recent small-batch releases rested for six weeks and bottled at full extrait concentration."
          actionHref="/shop"
          actionLabel="View all"
        />
        <ProductGrid products={newArrivals} />
      </section>

      {/* Interactive 3D Flacon Atelier Showcase */}
      <Bottle3DShowcase />

      {/* Under Rs. 2,000 Accessible Luxury Banner */}
      <PromoBanner />

      {/* Atelier Craftsmanship & Olfactory Philosophy */}
      <AtelierStory />

      {/* Featured Collection */}
      {featured.length > 0 && (
        <section
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24"
          aria-labelledby="featured-heading"
        >
          <SectionHeader
            id="featured-heading"
            eyebrow="House Signatures"
            title="Featured Collection"
            subtitle="Our most sought-after compositions — crafted for unforgettable sillage and subtle depth."
            actionHref="/shop?featured=true"
            actionLabel="Explore Signatures"
          />
          <ProductGrid products={featured} />
        </section>
      )}
    </>
  )
}
