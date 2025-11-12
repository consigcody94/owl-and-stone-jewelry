import { Product } from '@/lib/types';
import AddToCartButton from './AddToCartButton';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Image Gallery */}
      <div className="space-y-4">
        <div className="aspect-square bg-neutral-gray rounded-lg flex items-center justify-center">
          <svg className="w-32 h-32 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
        <p className="text-3xl font-semibold text-accent-gold mb-6">
          ${product.price.toLocaleString()}
        </p>

        <p className="text-gray-700 mb-6 leading-relaxed">
          {product.description}
        </p>

        {/* Materials */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-2">Materials</h3>
          <div className="flex flex-wrap gap-2">
            {product.materials.map(material => (
              <span
                key={material}
                className="px-3 py-1 bg-neutral-warm text-sm rounded-full"
              >
                {material}
              </span>
            ))}
          </div>
        </div>

        {/* Add to Cart */}
        <AddToCartButton product={product} />

        {/* Features */}
        <div className="mt-8 pt-8 border-t border-gray-200 space-y-3">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-accent-gold mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-semibold text-sm">Free Shipping</p>
              <p className="text-sm text-gray-600">On orders over $500</p>
            </div>
          </div>
          <div className="flex items-start">
            <svg className="w-5 h-5 text-accent-gold mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-semibold text-sm">Lifetime Warranty</p>
              <p className="text-sm text-gray-600">Against manufacturing defects</p>
            </div>
          </div>
          <div className="flex items-start">
            <svg className="w-5 h-5 text-accent-gold mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-semibold text-sm">Easy Returns</p>
              <p className="text-sm text-gray-600">30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
