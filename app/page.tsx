import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import VideoHero from '@/components/home/VideoHero';
import FeaturedProducts from '@/components/home/FeaturedProducts';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <VideoHero />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}
