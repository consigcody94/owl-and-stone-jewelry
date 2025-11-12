import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductGrid from '@/components/product/ProductGrid';
import { getAllProducts } from '@/lib/data/products';

export default function ShopPage() {
  const products = getAllProducts();

  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Shop All Jewelry
            </h1>
            <p className="text-lg text-gray-600">
              Explore our complete collection of handcrafted pieces
            </p>
          </div>

          <ProductGrid products={products} />
        </div>
      </main>
      <Footer />
    </>
  );
}
