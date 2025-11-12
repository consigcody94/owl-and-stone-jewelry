'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import { useCart } from '@/lib/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart } = useCart();

  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-serif font-bold mb-8">Shopping Cart</h1>

          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">Your cart is empty</p>
              <Link
                href="/shop"
                className="inline-block px-8 py-3 bg-accent-gold text-primary font-semibold rounded-md hover:bg-accent-bronze transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                {cart.items.map((item, index) => (
                  <CartItem key={`${item.product.id}-${index}`} item={item} />
                ))}
              </div>

              {/* Cart Summary */}
              <div>
                <CartSummary />
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
