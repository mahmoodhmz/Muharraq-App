'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';

const navLinks = [
  { key: 'home', href: '/' },
  { key: 'schedule', href: '/schedule' },
  { key: 'teams', href: '/teams' },
  { key: 'archive', href: '/archive' },
  { key: 'store', href: '/store' },
  { key: 'clubInfo', href: '/club-info' },
  { key: 'sponsors', href: '/sponsors' },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t, toggleLanguage, isRTL } = useLanguage();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-club-black shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-club-red rounded-full flex items-center justify-center text-white font-black text-sm border-2 border-white">
              MC
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-black text-sm leading-tight">نادي المحرق</p>
              <p className="text-red-400 text-xs font-semibold leading-tight">MUHARRAQ CLUB</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                className={`px-3 py-2 text-sm font-semibold rounded transition-all duration-200 ${
                  isActive(href)
                    ? 'bg-club-red text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.nav[key as keyof typeof t.nav]}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link
              href="/store"
              className="hidden sm:flex items-center gap-1 text-gray-300 hover:text-white transition-colors p-2"
              aria-label="Store"
            >
              <FaShoppingCart size={18} />
            </Link>
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-xs font-bold border border-club-red text-club-red hover:bg-club-red hover:text-white transition-all rounded"
            >
              {t.nav.langToggle}
            </button>
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-club-black border-t border-white/10"
          >
            <nav className="px-4 py-3 space-y-1">
              {navLinks.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2.5 text-sm font-semibold rounded transition-all ${
                    isActive(href)
                      ? 'bg-club-red text-white'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {t.nav[key as keyof typeof t.nav]}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
