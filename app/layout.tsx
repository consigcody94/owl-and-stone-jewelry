import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/context/CartContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "OWL & STONE - Luxury Jewelry | Wisdom in Every Stone",
    template: "%s | OWL & STONE"
  },
  description: "Discover exquisite handcrafted luxury jewelry at OWL & STONE. From timeless rings to elegant necklaces, each piece embodies sophistication and craftsmanship. Free shipping on orders over $500.",
  keywords: ["luxury jewelry", "handcrafted jewelry", "diamond rings", "gold necklaces", "designer jewelry", "fine jewelry", "engagement rings", "luxury accessories"],
  authors: [{ name: "OWL & STONE" }],
  creator: "OWL & STONE",
  publisher: "OWL & STONE",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://owlandstone.com",
    title: "OWL & STONE - Luxury Jewelry",
    description: "Discover exquisite handcrafted luxury jewelry. Wisdom in Every Stone.",
    siteName: "OWL & STONE",
  },
  twitter: {
    card: "summary_large_image",
    title: "OWL & STONE - Luxury Jewelry",
    description: "Discover exquisite handcrafted luxury jewelry. Wisdom in Every Stone.",
    creator: "@owlandstone",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
