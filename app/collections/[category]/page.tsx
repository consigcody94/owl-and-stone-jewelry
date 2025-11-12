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
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              {category.name}
            </h1>
            <p className="text-lg text-gray-600">
              {category.description}
            </p>
          </div>

          <ProductGrid products={products} />
        </div>
      </main>
      <Footer />
    </>
  );
}
