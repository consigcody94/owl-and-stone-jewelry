'use client';

import { useState } from 'react';
import { useCart } from '@/lib/context/CartContext';
import { Product } from '@/lib/types';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.variants?.sizes?.[0] || '');
  const [selectedMetal, setSelectedMetal] = useState(product.variants?.metals?.[0] || '');
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedMetal);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Size Selector */}
      {product.variants?.sizes && product.variants.sizes.length > 0 && (
        <div>
          <label className="block text-sm font-semibold mb-2">Size</label>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
          >
            {product.variants.sizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      )}

      {/* Metal Selector */}
      {product.variants?.metals && product.variants.metals.length > 0 && (
        <div>
          <label className="block text-sm font-semibold mb-2">Metal</label>
          <select
            value={selectedMetal}
            onChange={(e) => setSelectedMetal(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
          >
            {product.variants.metals.map(metal => (
              <option key={metal} value={metal}>{metal}</option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-semibold mb-2">Quantity</label>
        <input
          type="number"
          min="1"
          max="10"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="w-20 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
        />
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={`w-full py-4 text-lg font-semibold rounded-md transition-all duration-300 ${
          product.inStock
            ? 'bg-accent-gold text-primary hover:bg-accent-bronze'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {added ? 'Added to Cart!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}
