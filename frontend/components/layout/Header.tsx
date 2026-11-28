'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useSyncExternalStore } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useCartStore } from '@frontend/store/cart'
import { UserDropdown } from '@/components/auth/UserDropdown'

const emptySubscribe = () => () => {}

const navLinks = [
  { href: '/shop', label: 'Shop', matchExact: true },
  { href: '/shop?sort=newest', label: 'New Release', matchExact: false },
  { href: '/men', label: 'Men', matchExact: false },
  { href: '/women', label: 'Women', matchExact: false },
  { href: '/unisex', label: 'Unisex', matchExact: false },
]

export function Header() {
  const pathname = usePathname()
  const items = useCartStore((s) => s.items)
  const openDrawer = useCartStore((s) => s.openDrawer)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpenedPath, setMenuOpenedPath] = useState<string | null>(null)
  const menuOpen = menuOpenedPath === pathname

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 28)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const { data: session } = useSession()
  const totalItems = mounted ? items.reduce((sum, i) => sum + i.quantity, 0) : 0

  const isActiveLink = (href: string, matchExact: boolean) => {
    if (href.includes('?')) return false
    if (matchExact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-page-bg/85 backdrop-blur-xl border-b border-[var(--border-strong)] shadow-[0_10px_30px_-14px_rgba(35,16,8,0.14)]'
          : 'bg-page-bg/95 backdrop-blur-sm border-b border-[var(--border)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div
          className={`flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? 'h-16' : 'h-[72px]'
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex-shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
            aria-label="Zafiro Scents — Home"
          >
            <span className="font-display text-xl md:text-[22px] text-[#231008] tracking-[0.14em] uppercase transition-colors group-hover:text-[var(--accent)]">
              ZAFIRO
            </span>
            <span className="h-4 w-px bg-[var(--accent)]/45" aria-hidden="true" />
            <span className="text-[10px] font-sans uppercase tracking-[0.28em] text-[var(--accent)] font-medium">
              SCENTS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActiveLink(link.href, link.matchExact)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm px-1 ${
                    active
                      ? 'text-brand-accent font-semibold'
                      : 'text-nav-text hover:text-ink'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-brand-accent rounded-full"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {/* User Account / Profile link */}
            {session?.user ? (
              <UserDropdown user={session.user} />
            ) : (
              <Link
                href="/login"
                aria-label="Sign In"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-[#D9B7A3] bg-white/40 hover:bg-white hover:border-brand-accent text-ink transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                title="Sign In / Register"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
            )}

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag — ${totalItems} item${totalItems !== 1 ? 's' : ''}`}
              className="relative w-9 h-9 flex items-center justify-center rounded-full border border-[#D9B7A3] bg-white/40 hover:bg-white hover:border-brand-accent text-ink transition-all duration-200 hover:-translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <AnimatePresence mode="popLayout">
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                    className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-[#231008] text-[#FBEFE6] rounded-full text-[10px] font-semibold flex items-center justify-center px-1 tabular-nums shadow-xs"
                  >
                    {totalItems > 99 ? '99+' : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpenedPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-strong)] bg-white/40 hover:border-[var(--accent)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {menuOpen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-[var(--border)]"
              aria-label="Mobile navigation"
            >
              <div className="py-4 space-y-1">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-3 py-3 text-xs uppercase tracking-[0.18em] font-medium rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                        isActiveLink(link.href, link.matchExact)
                          ? 'text-[var(--accent)] bg-white/80 font-semibold'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white/60'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <div className="pt-3 border-t border-[var(--border)]/70 mt-3 space-y-1">
                  {session ? (
                    <>
                      <Link
                        href="/profile"
                        className="block px-3 py-2.5 text-sm font-medium text-[var(--accent)]"
                      >
                        My Account & Orders ({session.user?.name || 'Client'})
                      </Link>
                      <button
                        type="button"
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="w-full text-left px-3 py-2 text-xs uppercase tracking-wider text-red-700"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="block px-3 py-2.5 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                    >
                      Sign In / Register
                    </Link>
                  )}
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Hairline scroll progress bar */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#D98B67] via-[#C36F43] to-[#965335] pointer-events-none"
        aria-hidden="true"
      />
    </header>
  )
}
