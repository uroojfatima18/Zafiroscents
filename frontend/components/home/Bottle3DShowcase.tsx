'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { formatPrice } from '@frontend/utils'
import { useCartStore } from '@frontend/store/cart'

const Perfume3DCanvas = dynamic(
  () => import('@frontend/components/hero/Perfume3DCanvas').then((m) => m.Perfume3DCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] flex flex-col items-center justify-center gap-3">
        <div className="w-24 h-36 rounded-xl skeleton" />
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
          Preparing 3D Flacon…
        </p>
      </div>
    ),
  },
)

interface ShowcaseScent {
  id: string
  productId: string
  variantId: string
  slug: string
  name: string
  category: string
  tagline: string
  description: string
  scentColor: string
  accentColor: string
  auraColor: string
  price: number
  sizeMl: number
  image: string
  notesTop: string[]
  notesHeart: string[]
  notesBase: string[]
}

const showcaseScents: ShowcaseScent[] = [
  {
    id: 'noir',
    productId: 'prod-men-1',
    variantId: 'var-1-1',
    slug: 'noir-absolut',
    name: 'Noir Absolut',
    category: 'Pour Homme',
    tagline: 'Smoky Resins & Aged Leather',
    description:
      'Dark woods and smoky resins open the composition, revealing spiced saffron and aged leather over a warm benzoin and vetiver base.',
    scentColor: '#A9522A',
    accentColor: '#D4A56A',
    auraColor: 'rgba(195, 111, 67, 0.34)',
    price: 3800,
    sizeMl: 50,
    image: '/products/red-driftwood.jpg',
    notesTop: ['Black Pepper', 'Cardamom', 'Bergamot'],
    notesHeart: ['Aged Leather', 'Saffron', 'Smoky Oud'],
    notesBase: ['Benzoin', 'Vetiver', 'Musk'],
  },
  {
    id: 'jasmin',
    productId: 'prod-women-1',
    variantId: 'var-6-1',
    slug: 'jasmin-de-nuit',
    name: 'Jasmin de Nuit',
    category: 'Pour Femme',
    tagline: 'Opulent Nocturnal Floral',
    description:
      'Night-blooming jasmine captured at peak luminosity, grounded in creamy sandalwood and warm musk — intimate and unforgettable.',
    scentColor: '#5B7A5E',
    accentColor: '#D8B37C',
    auraColor: 'rgba(43, 84, 73, 0.25)',
    price: 3900,
    sizeMl: 50,
    image: '/products/green-bottle.jpg',
    notesTop: ['Bergamot', 'Pink Pepper', 'Green Leaves'],
    notesHeart: ['Night Jasmine', 'Ylang-Ylang', 'Rose de Mai'],
    notesBase: ['Sandalwood', 'Musk', 'Benzoin'],
  },
  {
    id: 'sel-marin',
    productId: 'prod-unisex-4',
    variantId: 'var-14-1',
    slug: 'sel-marin',
    name: 'Sel Marin',
    category: 'Genderless',
    tagline: 'Mineral Sea Salt & Driftwood',
    description:
      'Salt air, sea spray, and sun-warmed skin — an architectural aquatic offering a quiet, refined portrait of the ocean at dusk.',
    scentColor: '#4D7E92',
    accentColor: '#CFA876',
    auraColor: 'rgba(77, 126, 146, 0.26)',
    price: 2900,
    sizeMl: 50,
    image: '/products/blue-bottle.jpg',
    notesTop: ['Sea Salt', 'Ozonic Notes', 'Lemon'],
    notesHeart: ['Ambrette', 'Driftwood', 'Iris'],
    notesBase: ['Ambergris', 'Musk', 'Cedarwood'],
  },
  {
    id: 'velvet',
    productId: 'prod-women-4',
    variantId: 'var-9-1',
    slug: 'velvet-oud',
    name: 'Velvet Oud',
    category: 'Pour Femme',
    tagline: 'Rose Absolute & Rare Oud',
    description:
      'Sensual and deeply refined. Precious oud is softened by damask rose, patchouli, and Madagascar vanilla for velvety longevity.',
    scentColor: '#8B3428',
    accentColor: '#DFB47A',
    auraColor: 'rgba(139, 52, 40, 0.28)',
    price: 4500,
    sizeMl: 50,
    image: '/products/red-woodchips.jpg',
    notesTop: ['Rose Absolute', 'Saffron', 'Black Pepper'],
    notesHeart: ['Oud', 'Patchouli', 'Iris'],
    notesBase: ['Labdanum', 'Vanilla', 'Sandalwood'],
  },
  {
    id: 'lilas',
    productId: 'prod-women-5',
    variantId: 'var-10-1',
    slug: 'lilas-nacre',
    name: 'Lilas Nacré',
    category: 'Pour Femme',
    tagline: 'Luminous Lilac & White Cedar',
    description:
      'A springtime meditation. Delicate lilac and blush peony float above warm skin musk and cedarwood like morning light.',
    scentColor: '#8A6B9B',
    accentColor: '#DFBA88',
    auraColor: 'rgba(138, 107, 155, 0.25)',
    price: 1700,
    sizeMl: 30,
    image: '/products/purple-bottle.jpg',
    notesTop: ['Lilac', 'Green Leaves', 'Peach'],
    notesHeart: ['Peony', 'Rose', 'Lily of the Valley'],
    notesBase: ['Musk', 'Cedarwood', 'Amber'],
  },
]

export function Bottle3DShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const addItem = useCartStore((s) => s.addItem)
  const scent = showcaseScents[selectedIndex]

  const handleQuickAdd = () => {
    addItem({
      productVariantId: scent.variantId,
      productId: scent.productId,
      productSlug: scent.slug,
      productName: scent.name,
      productImage: scent.image,
      sizeMl: scent.sizeMl,
      price: scent.price,
      quantity: 1,
    })
  }

  return (
    <section
      className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24"
      aria-labelledby="atelier-3d-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden border border-[var(--border-strong)] bg-gradient-to-br from-[#FDFBF7] via-[#F8EFE6] to-[#F1DFD0] shadow-[0_28px_70px_-28px_rgba(35,16,8,0.2)]"
      >
        {/* Subtle studio pattern */}
        <div className="atelier-grain absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left: Interactive 3D Crystal Flacon Stage */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center p-4 sm:p-8">
            {/* Dynamic Scent Glow Behind Bottle */}
            <motion.div
              key={scent.id}
              initial={{ opacity: 0.4, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl"
              style={{
                background: `radial-gradient(circle, ${scent.auraColor} 0%, transparent 70%)`,
              }}
              aria-hidden="true"
            />

            {/* Top Left Studio Tag */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[var(--border)] shadow-2xs">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: scent.scentColor }} aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#231008] font-semibold">
                Interactive 3D Flacon
              </span>
            </div>

            <div className="w-full relative z-10">
              <Perfume3DCanvas
                scentName={scent.name}
                scentColor={scent.scentColor}
                accentColor={scent.accentColor}
              />
            </div>
          </div>

          {/* Right: Scent Selector & Olfactory Dossier */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 lg:pl-6 flex flex-col justify-center gap-6 border-t lg:border-t-0 lg:border-l border-[var(--border)] bg-white/40 backdrop-blur-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-7 h-px bg-[var(--accent)]" aria-hidden="true" />
                <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent)] font-semibold">
                  Interactive Atelier Preview
                </p>
              </div>
              <h2
                id="atelier-3d-heading"
                className="font-display text-3xl sm:text-4xl text-[#231008] leading-[1.1]"
              >
                Inspect Every <span className="italic text-[#965335]">Flacon</span>
              </h2>
            </div>

            {/* Interactive Scent Switcher Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select fragrance to inspect in 3D">
              {showcaseScents.map((item, idx) => {
                const active = idx === selectedIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIndex(idx)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-[#231008] text-[#FBEFE6] shadow-sm'
                        : 'bg-white/80 text-[#5E4537] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[#231008]'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-none"
                      style={{ backgroundColor: item.scentColor }}
                      aria-hidden="true"
                    />
                    {item.name}
                  </button>
                )
              })}
            </div>

            {/* Animated Scent Dossier */}
            <AnimatePresence mode="wait">
              <motion.div
                key={scent.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent)] font-semibold">
                        {scent.category} · {scent.tagline}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#231008] mt-1">
                        {scent.name}
                      </h3>
                    </div>
                    <p className="font-display text-2xl text-[#231008] tabular-nums">
                      {formatPrice(scent.price)}
                      <span className="text-xs font-sans text-[var(--text-muted)] ml-1.5">
                        / {scent.sizeMl} ml
                      </span>
                    </p>
                  </div>
                  <p className="text-sm text-[#5E4537] leading-relaxed mt-3">
                    {scent.description}
                  </p>
                </div>

                {/* Olfactory Pyramid Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { label: 'Top Notes', notes: scent.notesTop },
                    { label: 'Heart Notes', notes: scent.notesHeart },
                    { label: 'Base Notes', notes: scent.notesBase },
                  ].map((tier) => (
                    <div
                      key={tier.label}
                      className="p-3 rounded-xl bg-[#FDFBF7]/90 border border-[var(--border)]"
                    >
                      <p className="text-[9px] uppercase tracking-[0.22em] text-[var(--accent)] font-semibold mb-1.5">
                        {tier.label}
                      </p>
                      <p className="text-xs text-[#2D1F17] leading-relaxed">
                        {tier.notes.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="btn-sheen px-6 py-3.5 rounded-md bg-[#231008] hover:bg-[#C36F43] text-[#FBEFE6] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer shadow-sm"
                  >
                    Add {scent.sizeMl} ml to Bag
                  </button>
                  <Link
                    href={`/product/${scent.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[var(--border-strong)] bg-white/70 hover:border-[var(--accent)] hover:text-[var(--accent)] text-[#231008] text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                  >
                    Full Dossier
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
