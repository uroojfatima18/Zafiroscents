'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { formatPrice } from '@frontend/utils'

interface SignatureScent {
  id: string
  slug: string
  name: string
  category: string
  notes: string
  topNotes: string[]
  price: number
  sizeMl: number
  image: string
  mood: string
}

const signatureProducts: SignatureScent[] = [
  {
    id: 'noir',
    slug: 'noir-absolut',
    name: 'Noir Absolut',
    category: 'Men',
    notes: 'Smoky oud, aged leather, saffron',
    topNotes: ['Black Pepper', 'Cardamom', 'Bergamot'],
    price: 3800,
    sizeMl: 50,
    image: '/products/red-driftwood.jpg',
    mood: 'Dark Woods & Resin',
  },
  {
    id: 'jasmin',
    slug: 'jasmin-de-nuit',
    name: 'Jasmin de Nuit',
    category: 'Women',
    notes: 'Night jasmine, rose de mai, sandalwood',
    topNotes: ['Bergamot', 'Pink Pepper', 'Green Leaves'],
    price: 3900,
    sizeMl: 50,
    image: '/products/green-bottle.jpg',
    mood: 'Opulent Nocturnal Floral',
  },
  {
    id: 'velvet',
    slug: 'velvet-oud',
    name: 'Velvet Oud',
    category: 'Women',
    notes: 'Rose absolute, rare oud, vanilla',
    topNotes: ['Rose Absolute', 'Saffron', 'Black Pepper'],
    price: 4500,
    sizeMl: 50,
    image: '/products/red-woodchips.jpg',
    mood: 'Velvety Oriental',
  },
  {
    id: 'sel-marin',
    slug: 'sel-marin',
    name: 'Sel Marin',
    category: 'Unisex',
    notes: 'Sea salt, driftwood, warm ambergris',
    topNotes: ['Sea Salt', 'Ozonic Mist', 'Lemon'],
    price: 2900,
    sizeMl: 50,
    image: '/products/blue-bottle.jpg',
    mood: 'Mineral Coastal Dusk',
  },
  {
    id: 'lilas',
    slug: 'lilas-nacre',
    name: 'Lilas Nacré',
    category: 'Women',
    notes: 'Spring lilac, peony, white cedar',
    topNotes: ['Lilac', 'Peach', 'Green Leaves'],
    price: 1700,
    sizeMl: 30,
    image: '/products/purple-bottle.jpg',
    mood: 'Airy Luminous Floral',
  },
]

export function HeroSection() {
  const [activeId, setActiveId] = useState<string>('noir')
  const [marqueePaused, setMarqueePaused] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, prefersReducedMotion ? 1.02 : 1.09])

  const activeScent = signatureProducts.find((p) => p.id === activeId) ?? signatureProducts[0]

  return (
    <section
      ref={heroRef}
      className="w-full flex flex-col items-center justify-center pt-[92px] sm:pt-[100px] px-4 sm:px-6 lg:px-8 bg-page-bg pb-10"
      aria-label="Featured Collection Hero"
    >
      {/* Framed Editorial Hero Container */}
      <div className="w-full max-w-[1220px] mx-auto rounded-t-2xl relative overflow-hidden bg-hero-bg min-h-[580px] sm:min-h-0 sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/10] shadow-[0_24px_60px_-22px_rgba(35,16,8,0.28)] border border-b-0 border-[#D9B7A3]/50">
        {/* Layer 0: Parallax Background Photograph */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 w-full h-full z-0 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full relative"
          >
            <Image
              src="/hero/zafiro-peach-duo-hero.jpg"
              alt="Zafiro Scents signature luxury perfume bottles with embossed ZAFIRO backdrop"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1220px"
              className="object-cover object-center sm:object-right"
            />
          </motion.div>
        </motion.div>

        {/* Soft Editorial Readability Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#F7E7DA] via-[#F7E7DA]/78 to-transparent sm:hidden z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute inset-y-0 left-0 w-[68%] lg:w-[54%] bg-gradient-to-r from-[#F3DFCF]/82 via-[#F3DFCF]/45 to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle inner glass border sheen */}
        <div
          className="absolute inset-0 rounded-t-2xl ring-1 ring-inset ring-white/30 z-20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-Right Dynamic Scent Spotlight Card (Desktop/Tablet) */}
        <div className="hidden md:block absolute top-6 right-6 z-30 w-[268px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScent.id}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="luxury-glass rounded-xl p-3.5 shadow-[0_18px_40px_-14px_rgba(35,16,8,0.22)]"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-16 rounded-lg overflow-hidden flex-none border border-white/70 bg-[#F5EBE1]">
                  <Image
                    src={activeScent.image}
                    alt={activeScent.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
                      {activeScent.category} · {activeScent.sizeMl} ml
                    </span>
                    <span className="text-[11px] font-semibold text-[#231008] tabular-nums">
                      {formatPrice(activeScent.price)}
                    </span>
                  </div>
                  <p className="font-display text-base text-[#231008] truncate mt-0.5">
                    {activeScent.name}
                  </p>
                  <p className="text-[11px] text-[#6B4636] truncate mt-0.5">
                    {activeScent.mood}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#965335]/15 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1 min-w-0">
                  {activeScent.topNotes.slice(0, 2).map((note) => (
                    <span
                      key={note}
                      className="text-[9px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full bg-white/75 text-[#4A2415] border border-[#965335]/15"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/product/${activeScent.slug}`}
                  className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#231008] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1 flex-none"
                >
                  View
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Editorial Typography & CTAs */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-9 sm:inset-auto sm:bottom-[13%] sm:left-[5%] sm:px-0 sm:pb-4 sm:w-[60%] md:w-[46%] lg:w-[40%] z-30 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3.5 items-center text-center sm:items-start sm:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/65 backdrop-blur-sm border border-white/60 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" aria-hidden="true" />
              <span className="text-[10px] tracking-[0.24em] text-[#3A1B10] uppercase font-semibold">
                Limited Batch Atelier
              </span>
            </div>

            <h1
              className="font-display text-[#231008] leading-[1.03] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw + 0.7rem, 3.75rem)' }}
            >
              SCENTS <br className="hidden sm:block" />
              <span className="italic font-light text-[#4A2415]">ZAFIRO</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#4A2415]/90 leading-relaxed max-w-[340px]">
              Hand-poured extraites composed with rare botanicals, slow maceration, and quiet permanence.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5 mt-1.5 w-full sm:w-auto">
              <Link
                href="/shop"
                className="btn-sheen group w-full sm:w-auto justify-center bg-[#231008] hover:bg-[#3A1B10] text-[#FBEFE6] px-6 py-3.5 rounded-md text-[11px] tracking-[0.18em] uppercase font-semibold transition-all duration-300 hover:-translate-y-[2px] shadow-[0_12px_28px_-10px_rgba(35,16,8,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent flex items-center gap-2.5"
              >
                Explore Collection
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href={`/product/${activeScent.slug}`}
                className="group inline-flex items-center gap-2 text-[#231008] text-[11px] tracking-[0.16em] uppercase font-semibold py-2 px-1 border-b border-[#231008]/60 hover:border-[#231008] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>{activeScent.name}</span>
                <span className="text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature Interactive Marquee Rail */}
      <div className="w-full max-w-[1220px] mx-auto bg-rail-bg rounded-b-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row items-start lg:items-center gap-3.5 relative z-20 shadow-[0_24px_50px_-24px_rgba(30,18,13,0.45)] border-t border-white/10">
        <div className="flex items-center justify-between w-full lg:w-auto gap-3 flex-none">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E29A73]" aria-hidden="true" />
            <span className="text-[11px] tracking-[0.22em] text-[#F1C3A5] whitespace-nowrap font-semibold uppercase">
              Signature
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? 'Resume signature rail motion' : 'Pause signature rail motion'}
            className="w-7 h-7 rounded-full border border-white/15 hover:border-[#E29A73]/60 text-[#C9A796] hover:text-[#FBEFE6] flex items-center justify-center transition-colors cursor-pointer"
            title={marqueePaused ? 'Play rail' : 'Pause rail'}
          >
            {marqueePaused ? (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            )}
          </button>
        </div>

        {/* Continuous Marquee Container with soft edge masks */}
        <div
          className="w-full overflow-hidden relative"
          style={{
            maskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)',
          }}
        >
          <div
            className="animate-marquee flex gap-2.5"
            style={marqueePaused ? { animationPlayState: 'paused' } : undefined}
          >
            {[...signatureProducts, ...signatureProducts].map((product, idx) => {
              const isSelected = activeId === product.id
              return (
                <button
                  key={`${product.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  aria-pressed={isSelected}
                  className={`flex-none w-[236px] p-2 rounded-xl flex items-center gap-3 transition-all duration-250 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E29A73] ${
                    isSelected
                      ? 'bg-[#3A2820] border border-[#E29A73]/80 shadow-[0_0_20px_-6px_rgba(226,154,115,0.45)]'
                      : 'bg-rail-card border border-white/5 hover:bg-rail-card-active hover:border-white/15'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden relative flex-none ring-1 ring-white/15">
                    <Image src={product.image} alt={product.name} fill sizes="36px" className="object-cover" />
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] text-rail-text font-semibold truncate">
                        {product.name}
                      </span>
                      <span className="text-[10px] text-[#E29A73] tabular-nums flex-none">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <span className="text-[11px] text-rail-muted truncate mt-0.5">
                      {product.notes}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
