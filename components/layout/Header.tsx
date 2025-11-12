'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
      {/* Gold trim line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 lg:h-28">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="relative h-12 w-32 sm:h-16 sm:w-40 lg:h-20 lg:w-48">
              <Image
                src="/images/logo.png"
                alt="OWL & STONE"
                fill
                className="object-contain group-hover:opacity-80 transition-opacity duration-500"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            <Link href="/shop" className="text-xs font-sans font-medium uppercase tracking-ultra-wide text-accent-platinum hover:text-accent-gold transition-colors duration-500 relative group">
              <span>Shop All</span>
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-gold to-accent-gold-dark group-hover:w-full transition-all duration-500"></span>
            </Link>
            <Link href="/collections/rings" className="text-xs font-sans font-medium uppercase tracking-ultra-wide text-accent-platinum hover:text-accent-gold transition-colors duration-500 relative group">
              <span>Rings</span>
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-gold to-accent-gold-dark group-hover:w-full transition-all duration-500"></span>
            </Link>
            <Link href="/collections/necklaces" className="text-xs font-sans font-medium uppercase tracking-ultra-wide text-accent-platinum hover:text-accent-gold transition-colors duration-500 relative group">
              <span>Necklaces</span>
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-gold to-accent-gold-dark group-hover:w-full transition-all duration-500"></span>
            </Link>
            <Link href="/collections/earrings" className="text-xs font-sans font-medium uppercase tracking-ultra-wide text-accent-platinum hover:text-accent-gold transition-colors duration-500 relative group">
              <span>Earrings</span>
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-gold to-accent-gold-dark group-hover:w-full transition-all duration-500"></span>
            </Link>
            <Link href="/collections/bracelets" className="text-xs font-sans font-medium uppercase tracking-ultra-wide text-accent-platinum hover:text-accent-gold transition-colors duration-500 relative group">
              <span>Bracelets</span>
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-gold to-accent-gold-dark group-hover:w-full transition-all duration-500"></span>
            </Link>
          </nav>

          {/* Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8">
            <Link href="/cart" className="relative group p-2 -m-2">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-accent-platinum group-hover:text-accent-gold transition-colors duration-500 stroke-[1.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-gold text-primary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-luxury">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-accent-platinum hover:text-accent-gold transition-colors duration-500 p-2 -m-2"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-accent-gold/30 bg-primary-light/95 backdrop-blur-lg -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-b-3xl"
            >
              <div className="flex flex-col space-y-1 py-4">
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-wide text-accent-platinum hover:text-accent-gold active:text-accent-gold-dark transition-colors duration-300 py-4 px-4 -mx-4 rounded-xl hover:bg-accent-gold/5 active:scale-98"
                >
                  Shop All
                </Link>
                <Link
                  href="/collections/rings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-wide text-accent-platinum hover:text-accent-gold active:text-accent-gold-dark transition-colors duration-300 py-4 px-4 -mx-4 rounded-xl hover:bg-accent-gold/5 active:scale-98"
                >
                  Rings
                </Link>
                <Link
                  href="/collections/necklaces"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-wide text-accent-platinum hover:text-accent-gold active:text-accent-gold-dark transition-colors duration-300 py-4 px-4 -mx-4 rounded-xl hover:bg-accent-gold/5 active:scale-98"
                >
                  Necklaces
                </Link>
                <Link
                  href="/collections/earrings"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-wide text-accent-platinum hover:text-accent-gold active:text-accent-gold-dark transition-colors duration-300 py-4 px-4 -mx-4 rounded-xl hover:bg-accent-gold/5 active:scale-98"
                >
                  Earrings
                </Link>
                <Link
                  href="/collections/bracelets"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-wide text-accent-platinum hover:text-accent-gold active:text-accent-gold-dark transition-colors duration-300 py-4 px-4 -mx-4 rounded-xl hover:bg-accent-gold/5 active:scale-98"
                >
                  Bracelets
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
