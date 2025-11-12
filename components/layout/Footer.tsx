import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-4">OWL & STONE</h3>
            <p className="text-sm text-gray-300">
              Wisdom in Every Stone
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/collections/rings" className="hover:text-accent-gold transition-colors">Rings</Link></li>
              <li><Link href="/collections/necklaces" className="hover:text-accent-gold transition-colors">Necklaces</Link></li>
              <li><Link href="/collections/earrings" className="hover:text-accent-gold transition-colors">Earrings</Link></li>
              <li><Link href="/collections/bracelets" className="hover:text-accent-gold transition-colors">Bracelets</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-accent-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent-gold transition-colors">Contact</Link></li>
              <li><Link href="/shipping" className="hover:text-accent-gold transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-accent-gold transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm text-gray-300 mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-2 text-sm text-primary rounded-l-md focus:outline-none"
              />
              <button className="px-4 py-2 bg-accent-gold text-primary text-sm font-semibold rounded-r-md hover:bg-accent-bronze transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; 2025 OWL & STONE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
