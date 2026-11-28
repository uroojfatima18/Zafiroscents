'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

const footerNav = [
  {
    title: 'Collections',
    links: [
      { href: '/men', label: 'Pour Homme — Men' },
      { href: '/women', label: 'Pour Femme — Women' },
      { href: '/unisex', label: 'Genderless — Unisex' },
      { href: '/shop', label: 'Shop Full Atelier' },
      { href: '/shop?maxPrice=2000', label: 'Under Rs. 2,000' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { href: '/cart', label: 'Shopping Bag' },
      { href: '/checkout', label: 'Express Checkout' },
      { href: '/profile', label: 'Account & Order History' },
      { href: '/login', label: 'Sign In / Join Atelier' },
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage('Welcome to the Zafiro private list.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <footer className="relative bg-[#FDFBF7] border-t border-[var(--border)] mt-24 overflow-hidden">
      {/* Decorative warm ambient top accent */}
      <div className="luxury-hairline w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[420px] h-[420px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(226,154,115,0.45) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Atelier Service Bar */}
      <div className="border-b border-[var(--border)] bg-[#F5EBE1]/55">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            {[
              {
                title: 'Small-Batch Maceration',
                desc: 'Aged six weeks in Lahore for deeper sillage',
                icon: (
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                ),
              },
              {
                title: 'Complimentary Delivery',
                desc: 'On all atelier orders above Rs. 5,000 across Pakistan',
                icon: (
                  <>
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </>
                ),
              },
              {
                title: 'Extrait Concentration',
                desc: 'High-oil artisanal formulas crafted for 12-hour wear',
                icon: (
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                ),
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-white border border-[var(--border)] flex items-center justify-center text-[var(--accent)] flex-none shadow-2xs">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <p className="font-display text-sm text-[#231008]">{item.title}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-6 lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
            >
              <span className="font-display text-2xl text-[#231008] tracking-[0.14em] uppercase">
                ZAFIRO
              </span>
              <span className="h-4 w-px bg-[var(--accent)]/50" aria-hidden="true" />
              <span className="text-[11px] font-sans uppercase tracking-[0.28em] text-[var(--accent)] font-medium">
                SCENTS
              </span>
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-sm">
              Artisanal fragrances composed with slow intention and rare botanicals. Each bottle holds a quiet world — find yours.
            </p>

            {/* Newsletter */}
            <div className="pt-2 max-w-md">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)] font-semibold mb-3">
                Private Atelier List
              </p>
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2B5449]/10 border border-[#2B5449]/25 text-sm text-[#2B5449]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {message}
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5" noValidate>
                  <div className="flex-1 min-w-0">
                    <Input
                      id="newsletter-email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white/80 rounded-md"
                      aria-label="Email address for newsletter"
                      error={status === 'error' ? message : undefined}
                    />
                  </div>
                  <Button
                    type="submit"
                    loading={status === 'loading'}
                    size="md"
                    aria-label="Subscribe to newsletter"
                    className="btn-sheen flex-shrink-0 bg-[#231008] text-[#FBEFE6] hover:bg-[#C36F43] rounded-md text-xs uppercase tracking-[0.18em] px-6 h-[46px]"
                  >
                    Join
                  </Button>
                </form>
              )}
              <p className="text-[11px] text-[var(--text-muted)] mt-2.5">
                Early access to limited-edition pours and seasonal drops.
              </p>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.title} className="md:col-span-3 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#231008] font-semibold">
                {col.title}
              </p>
              <ul className="space-y-3" role="list">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-sm"
                    >
                      <span className="w-0 group-hover:w-2.5 h-px bg-[var(--accent)] transition-all duration-200" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Zafiro Scents. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              Hand-poured in Lahore, Pakistan
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
