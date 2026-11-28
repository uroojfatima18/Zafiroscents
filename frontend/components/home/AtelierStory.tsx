'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const pillars = [
  {
    number: '01',
    title: 'Rare Botanicals',
    metric: '42+ Raw Essences',
    description:
      'Sourced from heritage distillers — aged oud resin, Calabrian bergamot, night-picked jasmine, and wild saffron.',
  },
  {
    number: '02',
    title: 'Slow Maceration',
    metric: '6 Weeks Resting',
    description:
      'Every batch rests in darkened glass vessels for six uninterrupted weeks so top, heart, and base notes marry seamlessly.',
  },
  {
    number: '03',
    title: 'Extrait Permanence',
    metric: '25% Pure Oil',
    description:
      'Bottled at true Extrait de Parfum strength for an intimate, skin-hugging aura that lingers effortlessly past midnight.',
  },
]

export function AtelierStory() {
  return (
    <section
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24"
      aria-labelledby="atelier-story-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden bg-[#1E120D] text-[#FBEFE6] p-8 sm:p-12 lg:p-16 shadow-[0_28px_70px_-24px_rgba(30,18,13,0.55)] border border-[#E29A73]/15"
      >
        {/* Warm ambient glows */}
        <div
          className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E29A73 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C36F43 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-12">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-px bg-[#E29A73]" aria-hidden="true" />
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#E29A73] font-semibold">
                  The Zafiro Philosophy
                </p>
              </div>
              <h2
                id="atelier-story-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[46px] text-[#FDFBF7] leading-[1.08] text-balance"
              >
                Composed with patience,{' '}
                <span className="italic text-[#F1C3A5] font-light">worn with quiet confidence.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#C9A796] leading-relaxed lg:ml-auto max-w-md">
                Born in Lahore, Zafiro Scents rejects rushed mass perfumery. Each flacon is hand-poured in numbered micro-lots designed to evolve with your skin.
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-[#E29A73]/30 via-white/10 to-transparent" aria-hidden="true" />

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group p-6 sm:p-7 rounded-2xl bg-[#2C1C15]/80 border border-white/8 hover:border-[#E29A73]/40 transition-colors duration-300 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display italic text-2xl text-[#E29A73]">
                      {pillar.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#3A2A22] text-[#F1C3A5] font-medium">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#FDFBF7]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#C9A796] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="h-[1px] w-10 bg-[#E29A73]/40 group-hover:w-20 transition-all duration-300" aria-hidden="true" />
              </motion.div>
            ))}
          </div>

          {/* Editorial Footer Strip */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
            <p className="font-display italic text-base sm:text-lg text-[#F1C3A5]/90">
              “Perfume is the unseen architecture of memory.”
            </p>
            <Link
              href="/shop"
              className="btn-sheen inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#E29A73] hover:bg-[#F0B18E] text-[#231008] text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              Experience the Atelier
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
