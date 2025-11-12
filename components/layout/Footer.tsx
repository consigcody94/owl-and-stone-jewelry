import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="relative bg-primary-light/95 backdrop-blur-xl py-12 sm:py-16 lg:py-20 mt-16 sm:mt-24 lg:mt-32 rounded-t-3xl sm:rounded-t-[3rem]">
      {/* Gold trim line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent rounded-t-3xl sm:rounded-t-[3rem]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative h-12 w-32 sm:h-14 sm:w-36 lg:h-16 lg:w-40 mb-3 sm:mb-4">
              <Image
                src="/images/logo.png"
                alt="OWL & STONE"
                fill
                className="object-contain brightness-110"
              />
            </div>
            <p className="text-xs sm:text-sm text-accent-platinum leading-relaxed font-serif italic">
              Wisdom in Every Stone
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-ultra-wide mb-4 sm:mb-6 text-accent-gold">Shop</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li>
                <Link href="/collections/rings" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Rings
                </Link>
              </li>
              <li>
                <Link href="/collections/necklaces" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/collections/earrings" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Earrings
                </Link>
              </li>
              <li>
                <Link href="/collections/bracelets" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Bracelets
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-ultra-wide mb-4 sm:mb-6 text-accent-gold">Customer Care</h4>
            <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-neutral-gray hover:text-accent-gold transition-colors duration-500 font-light">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-[10px] sm:text-xs font-sans font-bold uppercase tracking-ultra-wide mb-4 sm:mb-6 text-accent-gold">Stay Connected</h4>
            <p className="text-xs sm:text-sm text-neutral-gray mb-4 sm:mb-6 leading-relaxed font-light">
              Subscribe for exclusive offers and updates
            </p>
            <div className="flex border border-accent-gold/30 rounded-full overflow-hidden shadow-luxury">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-3 sm:px-6 sm:py-3 text-xs sm:text-sm text-white bg-primary-lighter/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent-gold placeholder:text-neutral-gray-dark font-light rounded-l-full"
              />
              <button className="px-6 py-3 sm:px-8 sm:py-3 bg-accent-gold text-primary text-[10px] sm:text-xs font-sans font-bold uppercase tracking-wide hover:bg-accent-gold-dark active:scale-95 transition-all duration-500 rounded-r-full">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="mt-10 sm:mt-12 lg:mt-16 mb-6 sm:mb-8 h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent" />

        <div className="text-center text-xs sm:text-sm text-neutral-gray-dark font-light">
          <p>&copy; 2025 OWL & STONE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
