'use client'

const pillars = [
  'Small-Batch Extrait de Parfum',
  'Six-Week Slow Maceration',
  '25% Pure Fragrance Oil',
  'Hand-Poured in Lahore',
  'Complimentary Delivery Rs. 5,000+',
  'Rare Botanicals & Aged Resins',
]

export function AtelierRibbon() {
  return (
    <div
      className="w-full border-y border-[var(--border)] bg-[#FDFBF7]/75 backdrop-blur-xs py-3.5 overflow-hidden select-none"
      aria-label="Zafiro Scents Atelier Commitments"
    >
      <div
        className="animate-marquee-slow flex items-center gap-10"
        style={{
          maskImage: 'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        {[...pillars, ...pillars].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 flex-none">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6B4636] font-medium whitespace-nowrap">
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rotate-45 bg-[var(--accent)]/60 flex-none"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
