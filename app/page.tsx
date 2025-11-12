import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import VideoHero from '@/components/home/VideoHero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TrustBadges from '@/components/home/TrustBadges';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <VideoHero />
        <TrustBadges />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}
