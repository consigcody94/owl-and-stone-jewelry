'use client';

import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';

export default function CartSummary() {
  const { cart } = useCart();
  const shipping = cart.total > 500 ? 0 : 25;
  const total = cart.total + shipping;

  return (
    <div className="bg-neutral-warm rounded-lg p-6 sticky top-24">
      <h2 className="text-xl font-serif font-semibold mb-4">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold">${cart.total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Shipping</span>
          <span className="font-semibold">
            {shipping === 0 ? 'FREE' : `$${shipping}`}
          </span>
        </div>
        {cart.total < 500 && cart.total > 0 && (
          <p className="text-sm text-gray-600">
            Add ${(500 - cart.total).toLocaleString()} more for free shipping
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-gray-300 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-2xl font-bold text-accent-gold">
            ${total.toLocaleString()}
          </span>
        </div>
      </div>

      <Link
        href="/checkout"
        className="block w-full py-3 bg-accent-gold text-primary text-center font-semibold rounded-md hover:bg-accent-bronze transition-colors"
      >
        Proceed to Checkout
      </Link>

      <Link
        href="/shop"
        className="block w-full py-3 mt-3 border-2 border-primary text-primary text-center font-semibold rounded-md hover:bg-primary hover:text-white transition-all"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
