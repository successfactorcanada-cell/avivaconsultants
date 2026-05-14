'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import { clsx } from 'clsx';

const studyAbroadCountries = [
  { name: 'Canada',        href: '/study-abroad/canada' },
  { name: 'United Kingdom', href: '/study-abroad/uk' },
  { name: 'Australia',     href: '/study-abroad/australia' },
  { name: 'Ireland',       href: '/study-abroad/ireland' },
  { name: 'USA',           href: '/study-abroad/usa' },
  { name: 'Germany',       href: '/study-abroad/germany' },
  { name: 'Malaysia',      href: '/study-abroad/malaysia' },
  { name: 'Turkey',        href: '/study-abroad/turkey' },
];

const navLinks = [
  { label: 'Study Abroad', href: '/study-abroad', dropdown: studyAbroadCountries },
  { label: 'Business & Investment', href: '/business-investment' },
  { label: 'Immigration', href: '/immigration' },
  { label: 'About', href: '/about' },
  { label: 'Stories', href: '/stories' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredLink, setHoveredLink]   = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-brand-paper/80 backdrop-blur-md border-b border-brand-ink/10 py-3'
          : 'bg-transparent py-5',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 rounded"
          >
            <Image
              src="/logo.png"
              alt="Aviva Consultants PVT LTD"
              width={46}
              height={58}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {hoveredLink === link.href && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-brand-ink/6"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <button
                    onClick={() => setDropdownOpen((p) => !p)}
                    onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
                    className={clsx(
                      'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      pathname.startsWith(link.href) ? 'text-brand-ink' : 'text-brand-ink/70',
                    )}
                    aria-expanded={dropdownOpen}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={clsx('transition-transform', dropdownOpen && 'rotate-180')}
                    />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-brand-paper border border-brand-ink/10 rounded-2xl shadow-xl overflow-hidden p-2"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-brand-ink/70 hover:text-brand-ink hover:bg-brand-amber/15 transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {hoveredLink === link.href && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-brand-ink/6"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Link
                    href={link.href}
                    className={clsx(
                      'block px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      pathname === link.href ? 'text-brand-ink' : 'text-brand-ink/70',
                    )}
                  >
                    {link.label}
                  </Link>
                </div>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Button href="/contact" variant="primary" size="sm">
              Book Free Assessment
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 rounded-lg hover:bg-brand-ink/5 transition-colors focus-visible:ring-2 focus-visible:ring-brand-ink"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-brand-paper border-t border-brand-ink/10"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={clsx(
                      'block px-3 py-3 rounded-xl text-base font-medium transition-colors hover:bg-brand-ink/5',
                      pathname === link.href || pathname.startsWith(link.href)
                        ? 'text-brand-ink bg-brand-amber/15'
                        : 'text-brand-ink/70',
                    )}
                  >
                    {link.label}
                  </Link>
                  {link.dropdown && (
                    <div className="ml-4 flex flex-col gap-1 mt-1">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="px-3 py-2 rounded-lg text-sm text-brand-ink/60 hover:text-brand-ink hover:bg-brand-amber/10 transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 pt-4 border-t border-brand-ink/10">
                <Button href="/contact" variant="primary" className="w-full justify-center">
                  Book Free Assessment
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
