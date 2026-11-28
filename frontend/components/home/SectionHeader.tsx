'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface SectionHeaderProps {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  actionHref?: string
  actionLabel?: string
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  actionHref,
  actionLabel = 'View all',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
    >
      <div className="space-y-2 max-w-xl">
        <div className="flex items-center gap-3">
          <span className="w-7 h-px bg-[var(--accent)]" aria-hidden="true" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--accent)] font-semibold">
            {eyebrow}
          </p>
        </div>
        <h2
          id={id}
          className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#231008] leading-[1.1] text-balance"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-[var(--text-muted)] leading-relaxed pt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      {actionHref && (
        <Link
          href={actionHref}
          className="group self-start sm:self-end inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#231008] hover:text-[var(--accent)] transition-colors duration-200 py-1.5 border-b border-[#231008]/30 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xs"
        >
          <span>{actionLabel}</span>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </motion.div>
  )
}
