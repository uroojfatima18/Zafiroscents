'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export function PromoBanner() {
  return (
    <section
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24"
      aria-labelledby="promo-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden border border-[#C36F43]/25 shadow-[0_24px_60px_-24px_rgba(120,60,30,0.22)]"
        style={{
          background:
            'linear-gradient(135deg, #FDF6EF 0%, #F7E5D6 52%, #ECC6AE 100%)',
        }}
      >
        {/* Ambient radial accents */}
        <div
          className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(226,154,115,0.6) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(195,111,67,0.45) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 py-12 sm:py-16 px-7 sm:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-px bg-[var(--accent)]" aria-hidden="true" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent)] font-semibold">
                Accessible Luxury · Discovery Flacons
              </p>
            </div>
            <h2
              id="promo-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#231008] leading-[1.1] text-balance"
            >
              Fine fragrance under <span className="italic text-[#965335]">Rs. 2,000</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5E4537] max-w-lg leading-relaxed">
              A scent this considered should not require a compromise. Explore our 30 ml discovery flacons poured with the exact same extrait concentration.
            </p>
          </div>

          {/* Right Highlight Card + CTA */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end xl:items-center justify-end gap-4">
            <Link
              href="/product/lilas-nacre"
              className="group flex items-center gap-3.5 p-2.5 pr-4 rounded-xl bg-white/75 backdrop-blur-md border border-white/80 hover:border-[var(--accent)]/50 transition-all shadow-xs"
            >
              <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-[#F5EBE1] flex-none">
                <Image
                  src="/products/purple-bottle.jpg"
                  alt="Lilas Nacré 30 ml flacon"
                  fill
                  sizes="48px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold">
                  Featured · 30 ml
                </p>
                <p className="font-display text-base text-[#231008]">Lilas Nacré</p>
                <p className="text-xs font-medium text-[#6B4636] tabular-nums">Rs. 1,700</p>
              </div>
            </Link>

            <Link
              href="/shop?maxPrice=2000"
              id="promo-shop-link"
              className="btn-sheen group flex-shrink-0 inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] bg-[#231008] text-[#FBEFE6] hover:bg-[#C36F43] transition-all duration-300 hover:-translate-y-0.5 rounded-md shadow-[0_14px_30px_-12px_rgba(35,16,8,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              Discover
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
          </div>
        </div>
      </motion.div>
    </section>
  )
}
