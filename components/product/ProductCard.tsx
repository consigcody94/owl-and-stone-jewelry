import Link from 'next/link';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-square bg-neutral-gray relative overflow-hidden">
        {/* Placeholder image */}
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        {product.featured && (
          <span className="absolute top-4 left-4 bg-accent-gold text-primary text-xs font-semibold px-3 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-serif font-semibold mb-2 group-hover:text-accent-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-accent-gold">
            ${product.price.toLocaleString()}
          </p>
          {!product.inStock && (
            <span className="text-xs text-red-600 font-semibold">Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
