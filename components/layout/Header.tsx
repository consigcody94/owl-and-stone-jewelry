'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-gray">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-semibold tracking-tight">
              OWL & STONE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/shop" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Shop All
            </Link>
            <Link href="/collections/rings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Rings
            </Link>
            <Link href="/collections/necklaces" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Necklaces
            </Link>
            <Link href="/collections/earrings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Earrings
            </Link>
            <Link href="/collections/bracelets" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Bracelets
            </Link>
          </nav>

          {/* Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-neutral-gray">
            <div className="flex flex-col space-y-4">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Shop All
              </Link>
              <Link
                href="/collections/rings"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Rings
              </Link>
              <Link
                href="/collections/necklaces"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Necklaces
              </Link>
              <Link
                href="/collections/earrings"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Earrings
              </Link>
              <Link
                href="/collections/bracelets"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Bracelets
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
