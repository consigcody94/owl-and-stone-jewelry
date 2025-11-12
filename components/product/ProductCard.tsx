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
      className="group bg-gradient-to-br from-primary-lighter/50 to-primary/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-luxury-xl hover:shadow-[0_0_40px_rgba(201,169,97,0.3)] transition-all duration-500 relative"
    >
      {/* Luxury gold border effect */}
      <div className="absolute inset-0 border-2 border-accent-gold/20 group-hover:border-accent-gold transition-colors duration-500 rounded-2xl" />

      <div className="aspect-square bg-gradient-to-br from-neutral-warm to-white relative overflow-hidden">
        {/* Product Image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={95}
          loading="lazy"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.featured && (
          <span className="absolute top-4 left-4 bg-accent-gold/90 backdrop-blur-sm text-primary text-xs font-bold px-4 py-2 rounded-full z-10 shadow-luxury">
            Featured
          </span>
        )}
      </div>
      <div className="p-5 sm:p-6 lg:p-8">
        {/* Decorative line */}
        <div className="w-8 h-px bg-accent-gold mb-3 sm:mb-4 group-hover:w-12 sm:group-hover:w-16 transition-all duration-500" />

        <h3 className="text-xl sm:text-2xl font-serif font-semibold mb-2 sm:mb-3 text-white group-hover:text-accent-gold transition-colors duration-500 tracking-wide">
          {product.name}
        </h3>
        <p className="text-neutral-gray text-xs sm:text-sm mb-4 sm:mb-5 line-clamp-2 font-light leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-2xl sm:text-3xl font-display font-semibold text-accent-gold tracking-wide">
            ${product.price.toLocaleString()}
          </p>
          {!product.inStock && (
            <span className="text-xs text-red-400 font-semibold bg-red-900/20 px-3 py-1 rounded-full">Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
