import Link from 'next/link';
import Image from 'next/image';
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
        {/* Product Image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.featured && (
          <span className="absolute top-4 left-4 bg-accent-gold text-primary text-xs font-semibold px-3 py-1 rounded-full z-10">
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
