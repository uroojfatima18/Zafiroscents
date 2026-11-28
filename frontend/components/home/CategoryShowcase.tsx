'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SectionHeader } from './SectionHeader'

const collections = [
  {
    href: '/men',
    eyebrow: 'Pour Homme',
    title: 'Men',
    subtitle: 'Smoky woods, spiced cardamom, aged leather & dark resins.',
    image: '/products/red-driftwood.jpg',
    tag: 'Intense · Woody',
  },
  {
    href: '/women',
    eyebrow: 'Pour Femme',
    title: 'Women',
    subtitle: 'Nocturnal jasmine, velvet oud, rose absolute & soft peony.',
    image: '/products/green-bottle.jpg',
    tag: 'Opulent · Floral',
  },
  {
    href: '/unisex',
    eyebrow: 'Genderless',
    title: 'Unisex',
    subtitle: 'Mineral sea salt, sun-warmed driftwood & luminous ambergris.',
    image: '/products/blue-bottle.jpg',
    tag: 'Crisp · Mineral',
  },
]

export function CategoryShowcase() {
  return (
    <section
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24"
      aria-labelledby="collections-heading"
    >
      <SectionHeader
        id="collections-heading"
        eyebrow="Curated Editions"
        title="Explore by Signature"
        subtitle="Three olfactory worlds crafted for quiet permanence — from dusk-lit woods to luminous skin musks."
        actionHref="/shop"
        actionLabel="Browse All"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {collections.map((item, idx) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
              duration: 0.65,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={item.href}
              className="group relative block aspect-[4/5] rounded-2xl overflow-hidden bg-[#2D1F17] border border-[var(--border)] card-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <Image
                src={item.image}
                alt={`${item.title} Fragrance Collection`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />

              {/* Layered luxury gradient scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1E120D]/90 via-[#1E120D]/30 to-[#1E120D]/10 transition-opacity duration-300 group-hover:from-[#1E120D]/95"
                aria-hidden="true"
              />

              {/* Top floating tag */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FDFBF7]/18 backdrop-blur-md border border-white/25 text-[10px] uppercase tracking-[0.2em] text-[#FBEFE6] font-medium">
                  {item.tag}
                </span>
              </div>

              {/* Bottom Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 z-10 flex flex-col gap-2">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#F1C3A5] font-semibold">
                  {item.eyebrow}
                </p>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl sm:text-[34px] text-[#FDFBF7] leading-none">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#E8D7C7]/90 leading-relaxed mt-2.5 max-w-[260px]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#FDFBF7]/15 backdrop-blur-md border border-white/25 text-[#FDFBF7] group-hover:bg-[#E29A73] group-hover:border-[#E29A73] group-hover:text-[#231008] flex items-center justify-center flex-none transition-all duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
