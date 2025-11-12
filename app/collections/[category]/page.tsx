import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductGrid from '@/components/product/ProductGrid';
import { getProductsByCategory, getCategoryBySlug, getAllCategories } from '@/lib/data/products';

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map(category => ({
    category: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = getCategoryBySlug(params.category);
  const products = getProductsByCategory(params.category);

  if (!category) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="pt-20 sm:pt-24 lg:pt-28 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="mb-12 sm:mb-16 lg:mb-20 text-center">
            {/* Decorative line */}
            <div className="w-16 sm:w-20 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto mb-6 sm:mb-8" />

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 text-white tracking-luxury">
              {category.name}
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-serif font-light text-accent-platinum italic tracking-wide max-w-2xl mx-auto px-4">
              {category.description}
            </p>

            {/* Decorative line */}
            <div className="w-16 sm:w-20 h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto mt-6 sm:mt-8" />
          </div>

          <ProductGrid products={products} />
        </div>
      </main>
      <Footer />
    </>
  );
}
