'use client';

import { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/lib/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 py-6 border-b border-gray-200">
      {/* Image */}
      <div className="w-24 h-24 bg-neutral-gray rounded flex-shrink-0 flex items-center justify-center">
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      </div>

      {/* Details */}
      <div className="flex-1">
        <h3 className="font-serif font-semibold text-lg">{item.product.name}</h3>
        {item.selectedSize && (
          <p className="text-sm text-gray-600">Size: {item.selectedSize}</p>
        )}
        {item.selectedMetal && (
          <p className="text-sm text-gray-600">Metal: {item.selectedMetal}</p>
        )}
        <p className="text-accent-gold font-semibold mt-1">
          ${item.product.price.toLocaleString()}
        </p>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-12 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
        >
          +
        </button>
      </div>

      {/* Total */}
      <div className="w-24 text-right">
        <p className="font-semibold">
          ${(item.product.price * item.quantity).toLocaleString()}
        </p>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeFromCart(item.product.id)}
        className="text-red-600 hover:text-red-800"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
