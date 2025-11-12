import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductDetail from '@/components/product/ProductDetail';
import { getProductById, getAllProducts } from '@/lib/data/products';

export async function generateStaticParams() {
  const products = getAllProducts();
  return products.map(product => ({
    slug: product.id,
  }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductById(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <ProductDetail product={product} />
        </div>
      </main>
      <Footer />
    </>
  );
}
