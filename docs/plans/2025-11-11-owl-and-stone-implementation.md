# OWL & STONE Jewelry Site Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a production-ready luxury jewelry e-commerce demo with Next.js 14, React, TypeScript, and Tailwind CSS featuring a full-screen video hero, product catalog, shopping cart, and checkout flows.

**Architecture:** Next.js App Router with Server Components for product pages and layouts, Client Components for interactive features (cart, filters, search). Mock data in JSON files with React Context for state management. Tailwind CSS with Shadcn/ui components for consistent, accessible UI.

**Tech Stack:** Next.js 14.2+, React 18+, TypeScript 5+, Tailwind CSS 3.4+, Shadcn/ui, React Context API

---

## Task 1: Project Initialization

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `next.config.js`
- Create: `.gitignore`

**Step 1: Initialize Next.js project with TypeScript**

Run: `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"`

When prompted:
- Would you like to use TypeScript? Yes
- Would you like to use ESLint? Yes
- Would you like to use Tailwind CSS? Yes
- Would you like to use `src/` directory? No
- Would you like to use App Router? Yes
- Would you like to customize the default import alias? Yes (@/*)

Expected: Project scaffolded with Next.js 14+, TypeScript, Tailwind CSS

**Step 2: Verify installation**

Run: `npm run dev`
Expected: Server starts on http://localhost:3000

**Step 3: Stop dev server and commit initial setup**

Run: `Ctrl+C` to stop server

```bash
git add .
git commit -m "chore: initialize Next.js project with TypeScript and Tailwind"
```

---

## Task 2: Configure Tailwind with Custom Theme

**Files:**
- Modify: `tailwind.config.ts`
- Create: `app/globals.css`

**Step 1: Update Tailwind config with custom colors**

In `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1a1a1a",
          light: "#2d2d2d",
        },
        accent: {
          gold: "#d4af37",
          bronze: "#cd7f32",
        },
        neutral: {
          warm: "#f8f8f8",
          gray: "#e5e5e5",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 2: Update global styles**

In `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans text-primary antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-serif;
  }
}
```

**Step 3: Commit theme configuration**

```bash
git add tailwind.config.ts app/globals.css
git commit -m "feat: add custom Tailwind theme for jewelry brand"
```

---

## Task 3: Setup TypeScript Types

**Files:**
- Create: `lib/types/index.ts`

**Step 1: Create product and category types**

In `lib/types/index.ts`:

```typescript
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets';
  materials: string[];
  inStock: boolean;
  featured?: boolean;
  variants?: {
    sizes?: string[];
    metals?: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedMetal?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}
```

**Step 2: Commit types**

```bash
git add lib/types/index.ts
git commit -m "feat: add TypeScript types for products, cart, and orders"
```

---

## Task 4: Create Mock Data

**Files:**
- Create: `lib/data/products.json`
- Create: `lib/data/categories.json`
- Create: `lib/data/products.ts` (helper functions)

**Step 1: Create products data**

In `lib/data/products.json`:

```json
[
  {
    "id": "ring-1",
    "name": "Eternal Wisdom Band",
    "description": "A timeless 14k gold band featuring an intricately engraved owl motif, symbolizing wisdom and elegance.",
    "price": 1299,
    "images": ["/images/products/ring-1-1.jpg", "/images/products/ring-1-2.jpg"],
    "category": "rings",
    "materials": ["14k Gold"],
    "inStock": true,
    "featured": true,
    "variants": {
      "sizes": ["5", "6", "7", "8", "9"],
      "metals": ["Yellow Gold", "White Gold", "Rose Gold"]
    }
  },
  {
    "id": "necklace-1",
    "name": "Nocturnal Diamond Pendant",
    "description": "A stunning owl-shaped pendant crafted in white gold, adorned with brilliant-cut diamonds.",
    "price": 2499,
    "images": ["/images/products/necklace-1-1.jpg", "/images/products/necklace-1-2.jpg"],
    "category": "necklaces",
    "materials": ["18k White Gold", "Diamonds"],
    "inStock": true,
    "featured": true
  },
  {
    "id": "earring-1",
    "name": "Owl Stud Earrings",
    "description": "Delicate owl stud earrings in rose gold with sapphire eyes, perfect for everyday elegance.",
    "price": 899,
    "images": ["/images/products/earring-1-1.jpg"],
    "category": "earrings",
    "materials": ["14k Rose Gold", "Sapphire"],
    "inStock": true,
    "featured": true
  },
  {
    "id": "bracelet-1",
    "name": "Stone & Feather Bracelet",
    "description": "An elegant bracelet featuring alternating gemstones and feather charms in sterling silver.",
    "price": 649,
    "images": ["/images/products/bracelet-1-1.jpg"],
    "category": "bracelets",
    "materials": ["Sterling Silver", "Mixed Gemstones"],
    "inStock": true,
    "featured": false
  },
  {
    "id": "ring-2",
    "name": "Athena Engagement Ring",
    "description": "A breathtaking solitaire diamond ring with owl-inspired prongs in platinum.",
    "price": 5999,
    "images": ["/images/products/ring-2-1.jpg", "/images/products/ring-2-2.jpg"],
    "category": "rings",
    "materials": ["Platinum", "Diamond"],
    "inStock": true,
    "featured": true,
    "variants": {
      "sizes": ["5", "5.5", "6", "6.5", "7", "7.5", "8"]
    }
  }
]
```

**Step 2: Create categories data**

In `lib/data/categories.json`:

```json
[
  {
    "id": "rings",
    "name": "Rings",
    "slug": "rings",
    "description": "Timeless bands and statement rings crafted with wisdom",
    "image": "/images/categories/rings.jpg"
  },
  {
    "id": "necklaces",
    "name": "Necklaces",
    "slug": "necklaces",
    "description": "Elegant pendants and chains for every occasion",
    "image": "/images/categories/necklaces.jpg"
  },
  {
    "id": "earrings",
    "name": "Earrings",
    "slug": "earrings",
    "description": "Delicate studs and statement drops",
    "image": "/images/categories/earrings.jpg"
  },
  {
    "id": "bracelets",
    "name": "Bracelets",
    "slug": "bracelets",
    "description": "Graceful bracelets and bangles",
    "image": "/images/categories/bracelets.jpg"
  }
]
```

**Step 3: Create data helper functions**

In `lib/data/products.ts`:

```typescript
import { Product, Category } from '@/lib/types';
import productsData from './products.json';
import categoriesData from './categories.json';

export const products: Product[] = productsData as Product[];
export const categories: Category[] = categoriesData as Category[];

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
```

**Step 4: Commit mock data**

```bash
git add lib/data/
git commit -m "feat: add mock product and category data"
```

---

## Task 5: Create Placeholder Images Directory

**Files:**
- Create: `public/images/hero-video-placeholder.jpg`
- Create: `public/images/logo.svg`
- Create: `public/images/products/.gitkeep`
- Create: `public/images/categories/.gitkeep`

**Step 1: Create image directories**

Run: `mkdir -p public/images/products public/images/categories`

**Step 2: Create .gitkeep files**

Run: `touch public/images/products/.gitkeep public/images/categories/.gitkeep`

**Step 3: Create simple OWL & STONE logo SVG**

In `public/images/logo.svg`:

```svg
<svg width="200" height="60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="10" y="40" font-family="Playfair Display, serif" font-size="24" font-weight="600" fill="#1a1a1a">
    OWL & STONE
  </text>
</svg>
```

**Step 4: Commit placeholder structure**

```bash
git add public/images/
git commit -m "feat: add placeholder image directories and logo"
```

---

## Task 6: Create Cart Context

**Files:**
- Create: `lib/context/CartContext.tsx`

**Step 1: Create cart context with state management**

In `lib/context/CartContext.tsx`:

```typescript
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Cart, CartItem, Product } from '@/lib/types';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedMetal?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('owl-stone-cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('owl-stone-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity = 1, selectedSize?: string, selectedMetal?: string) => {
    setCart(prev => {
      const existingItemIndex = prev.items.findIndex(
        item => item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedMetal === selectedMetal
      );

      let newItems: CartItem[];
      if (existingItemIndex > -1) {
        newItems = [...prev.items];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems = [...prev.items, { product, quantity, selectedSize, selectedMetal }];
      }

      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const newItems = prev.items.filter(item => item.product.id !== productId);
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
      const newItems = prev.items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
```

**Step 2: Commit cart context**

```bash
git add lib/context/CartContext.tsx
git commit -m "feat: add cart context with localStorage persistence"
```

---

## Task 7: Create Root Layout with Cart Provider

**Files:**
- Modify: `app/layout.tsx`

**Step 1: Update root layout**

In `app/layout.tsx`:

```typescript
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/context/CartContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "OWL & STONE - Luxury Jewelry",
  description: "Wisdom in Every Stone. Discover our collection of handcrafted luxury jewelry.",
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
```

**Step 2: Commit layout updates**

```bash
git add app/layout.tsx
git commit -m "feat: wrap app with CartProvider and configure fonts"
```

---

## Task 8: Create Header Component

**Files:**
- Create: `components/layout/Header.tsx`

**Step 1: Create header with navigation and cart icon**

In `components/layout/Header.tsx`:

```typescript
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-gray">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-semibold tracking-tight">
              OWL & STONE
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/shop" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Shop All
            </Link>
            <Link href="/collections/rings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Rings
            </Link>
            <Link href="/collections/necklaces" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Necklaces
            </Link>
            <Link href="/collections/earrings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Earrings
            </Link>
            <Link href="/collections/bracelets" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Bracelets
            </Link>
          </nav>

          {/* Cart */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
```

**Step 2: Commit header component**

```bash
git add components/layout/Header.tsx
git commit -m "feat: add header with navigation and cart indicator"
```

---

## Task 9: Create Footer Component

**Files:**
- Create: `components/layout/Footer.tsx`

**Step 1: Create footer with links**

In `components/layout/Footer.tsx`:

```typescript
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-4">OWL & STONE</h3>
            <p className="text-sm text-gray-300">
              Wisdom in Every Stone
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/collections/rings" className="hover:text-accent-gold transition-colors">Rings</Link></li>
              <li><Link href="/collections/necklaces" className="hover:text-accent-gold transition-colors">Necklaces</Link></li>
              <li><Link href="/collections/earrings" className="hover:text-accent-gold transition-colors">Earrings</Link></li>
              <li><Link href="/collections/bracelets" className="hover:text-accent-gold transition-colors">Bracelets</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-accent-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent-gold transition-colors">Contact</Link></li>
              <li><Link href="/shipping" className="hover:text-accent-gold transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-accent-gold transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm text-gray-300 mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-2 text-sm text-primary rounded-l-md focus:outline-none"
              />
              <button className="px-4 py-2 bg-accent-gold text-primary text-sm font-semibold rounded-r-md hover:bg-accent-bronze transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; 2025 OWL & STONE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Commit footer component**

```bash
git add components/layout/Footer.tsx
git commit -m "feat: add footer with navigation and newsletter signup"
```

---

## Task 10: Create Homepage with Video Hero

**Files:**
- Modify: `app/page.tsx`
- Create: `components/home/VideoHero.tsx`
- Create: `components/home/FeaturedProducts.tsx`

**Step 1: Create video hero component**

In `components/home/VideoHero.tsx`:

```typescript
export default function VideoHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background - Placeholder with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent-bronze">
        {/* Note: Replace with actual video when provided */}
        {/* <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video> */}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight">
          OWL & STONE
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-light tracking-wide">
          Wisdom in Every Stone
        </p>
        <a
          href="#featured"
          className="px-8 py-4 bg-accent-gold text-primary text-lg font-semibold rounded-md hover:bg-white transition-all duration-300 transform hover:scale-105"
        >
          Explore Collection
        </a>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Create featured products component**

In `components/home/FeaturedProducts.tsx`:

```typescript
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/data/products';
import Image from 'next/image';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section id="featured" className="py-20 bg-neutral-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-gray-600">
            Handcrafted pieces that embody timeless elegance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(product => (
            <Link
              key={product.id}
              href={`/shop/${product.id}`}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="aspect-square bg-neutral-gray relative overflow-hidden">
                {/* Placeholder - will show actual images when provided */}
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-semibold mb-2 group-hover:text-accent-gold transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <p className="text-2xl font-semibold text-accent-gold">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border-2 border-primary text-primary font-semibold rounded-md hover:bg-primary hover:text-white transition-all duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
```

**Step 3: Update homepage**

In `app/page.tsx`:

```typescript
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
```

**Step 4: Test the homepage**

Run: `npm run dev`
Expected: Homepage loads with header, video hero, featured products, and footer at http://localhost:3000

**Step 5: Commit homepage**

```bash
git add app/page.tsx components/home/
git commit -m "feat: add homepage with video hero and featured products"
```

---

## Task 11: Create Shop Page with Product Grid

**Files:**
- Create: `app/shop/page.tsx`
- Create: `components/product/ProductGrid.tsx`
- Create: `components/product/ProductCard.tsx`

**Step 1: Create product card component**

In `components/product/ProductCard.tsx`:

```typescript
import Link from 'next/link';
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
        {/* Placeholder image */}
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        {product.featured && (
          <span className="absolute top-4 left-4 bg-accent-gold text-primary text-xs font-semibold px-3 py-1 rounded-full">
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
```

**Step 2: Create product grid component**

In `components/product/ProductGrid.tsx`:

```typescript
import { Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

**Step 3: Create shop page**

In `app/shop/page.tsx`:

```typescript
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
```

**Step 4: Test shop page**

Run: `npm run dev` and navigate to http://localhost:3000/shop
Expected: Product grid displays all products

**Step 5: Commit shop page**

```bash
git add app/shop/ components/product/
git commit -m "feat: add shop page with product grid and cards"
```

---

## Task 12: Create Product Detail Page

**Files:**
- Create: `app/shop/[slug]/page.tsx`
- Create: `components/product/ProductDetail.tsx`
- Create: `components/product/AddToCartButton.tsx`

**Step 1: Create add to cart button**

In `components/product/AddToCartButton.tsx`:

```typescript
'use client';

import { useState } from 'react';
import { useCart } from '@/lib/context/CartContext';
import { Product } from '@/lib/types';

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.variants?.sizes?.[0] || '');
  const [selectedMetal, setSelectedMetal] = useState(product.variants?.metals?.[0] || '');
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedMetal);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Size Selector */}
      {product.variants?.sizes && product.variants.sizes.length > 0 && (
        <div>
          <label className="block text-sm font-semibold mb-2">Size</label>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
          >
            {product.variants.sizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      )}

      {/* Metal Selector */}
      {product.variants?.metals && product.variants.metals.length > 0 && (
        <div>
          <label className="block text-sm font-semibold mb-2">Metal</label>
          <select
            value={selectedMetal}
            onChange={(e) => setSelectedMetal(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
          >
            {product.variants.metals.map(metal => (
              <option key={metal} value={metal}>{metal}</option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-semibold mb-2">Quantity</label>
        <input
          type="number"
          min="1"
          max="10"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="w-20 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
        />
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock}
        className={`w-full py-4 text-lg font-semibold rounded-md transition-all duration-300 ${
          product.inStock
            ? 'bg-accent-gold text-primary hover:bg-accent-bronze'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {added ? 'Added to Cart!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}
```

**Step 2: Create product detail component**

In `components/product/ProductDetail.tsx`:

```typescript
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
```

**Step 3: Create product detail page**

In `app/shop/[slug]/page.tsx`:

```typescript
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
```

**Step 4: Test product detail page**

Run: Navigate to http://localhost:3000/shop/ring-1
Expected: Product detail page shows with add to cart functionality

**Step 5: Commit product detail page**

```bash
git add app/shop/[slug]/ components/product/ProductDetail.tsx components/product/AddToCartButton.tsx
git commit -m "feat: add product detail page with add to cart"
```

---

## Task 13: Create Cart Page

**Files:**
- Create: `app/cart/page.tsx`
- Create: `components/cart/CartItem.tsx`
- Create: `components/cart/CartSummary.tsx`

**Step 1: Create cart item component**

In `components/cart/CartItem.tsx`:

```typescript
'use client';

import { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/lib/context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 py-6 border-b border-gray-200">
      {/* Image */}
      <div className="w-24 h-24 bg-neutral-gray rounded flex-shrink-0 flex items-center justify-center">
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      </div>

      {/* Details */}
      <div className="flex-1">
        <h3 className="font-serif font-semibold text-lg">{item.product.name}</h3>
        {item.selectedSize && (
          <p className="text-sm text-gray-600">Size: {item.selectedSize}</p>
        )}
        {item.selectedMetal && (
          <p className="text-sm text-gray-600">Metal: {item.selectedMetal}</p>
        )}
        <p className="text-accent-gold font-semibold mt-1">
          ${item.product.price.toLocaleString()}
        </p>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-12 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
        >
          +
        </button>
      </div>

      {/* Total */}
      <div className="w-24 text-right">
        <p className="font-semibold">
          ${(item.product.price * item.quantity).toLocaleString()}
        </p>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeFromCart(item.product.id)}
        className="text-red-600 hover:text-red-800"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
```

**Step 2: Create cart summary component**

In `components/cart/CartSummary.tsx`:

```typescript
'use client';

import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';

export default function CartSummary() {
  const { cart } = useCart();
  const shipping = cart.total > 500 ? 0 : 25;
  const total = cart.total + shipping;

  return (
    <div className="bg-neutral-warm rounded-lg p-6 sticky top-24">
      <h2 className="text-xl font-serif font-semibold mb-4">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold">${cart.total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Shipping</span>
          <span className="font-semibold">
            {shipping === 0 ? 'FREE' : `$${shipping}`}
          </span>
        </div>
        {cart.total < 500 && cart.total > 0 && (
          <p className="text-sm text-gray-600">
            Add ${(500 - cart.total).toLocaleString()} more for free shipping
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-gray-300 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-2xl font-bold text-accent-gold">
            ${total.toLocaleString()}
          </span>
        </div>
      </div>

      <Link
        href="/checkout"
        className="block w-full py-3 bg-accent-gold text-primary text-center font-semibold rounded-md hover:bg-accent-bronze transition-colors"
      >
        Proceed to Checkout
      </Link>

      <Link
        href="/shop"
        className="block w-full py-3 mt-3 border-2 border-primary text-primary text-center font-semibold rounded-md hover:bg-primary hover:text-white transition-all"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
```

**Step 3: Create cart page**

In `app/cart/page.tsx`:

```typescript
'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import { useCart } from '@/lib/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart } = useCart();

  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-serif font-bold mb-8">Shopping Cart</h1>

          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">Your cart is empty</p>
              <Link
                href="/shop"
                className="inline-block px-8 py-3 bg-accent-gold text-primary font-semibold rounded-md hover:bg-accent-bronze transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                {cart.items.map((item, index) => (
                  <CartItem key={`${item.product.id}-${index}`} item={item} />
                ))}
              </div>

              {/* Cart Summary */}
              <div>
                <CartSummary />
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
```

**Step 4: Test cart page**

Run: Add products to cart and navigate to http://localhost:3000/cart
Expected: Cart displays items with quantity controls and summary

**Step 5: Commit cart page**

```bash
git add app/cart/ components/cart/
git commit -m "feat: add cart page with item management and summary"
```

---

## Task 14: Create Checkout Page

**Files:**
- Create: `app/checkout/page.tsx`

**Step 1: Create checkout page**

In `app/checkout/page.tsx`:

```typescript
'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/lib/context/CartContext';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const shipping = cart.total > 500 ? 0 : 25;
  const total = cart.total + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock checkout - just clear cart and show success
    alert('Order placed successfully! (Demo mode)');
    clearCart();
    router.push('/');
  };

  if (cart.items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <>
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-serif font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Information */}
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h2 className="text-xl font-serif font-semibold mb-4">Contact Information</h2>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h2 className="text-xl font-serif font-semibold mb-4">Shipping Address</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold mb-2">Address</label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold mb-2">ZIP Code</label>
                      <input
                        type="text"
                        name="zip"
                        required
                        value={formData.zip}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h2 className="text-xl font-serif font-semibold mb-4">Payment Information</h2>
                  <p className="text-sm text-gray-600 mb-4">Demo mode - no real payment processing</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                        <input
                          type="text"
                          name="expiryDate"
                          required
                          value={formData.expiryDate}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">CVV</label>
                        <input
                          type="text"
                          name="cvv"
                          required
                          value={formData.cvv}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-accent-gold text-primary text-lg font-semibold rounded-md hover:bg-accent-bronze transition-colors"
                >
                  Place Order - ${total.toLocaleString()}
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="bg-neutral-warm rounded-lg p-6 h-fit sticky top-24">
              <h2 className="text-xl font-serif font-semibold mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.items.map((item, index) => (
                  <div key={`${item.product.id}-${index}`} className="flex justify-between text-sm">
                    <span>{item.product.name} x {item.quantity}</span>
                    <span>${(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-300">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${cart.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping}`}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-300 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-accent-gold">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
```

**Step 2: Test checkout page**

Run: Navigate to http://localhost:3000/checkout with items in cart
Expected: Checkout form displays with order summary

**Step 3: Commit checkout page**

```bash
git add app/checkout/
git commit -m "feat: add checkout page with form and order summary"
```

---

## Task 15: Create Category Pages

**Files:**
- Create: `app/collections/[category]/page.tsx`

**Step 1: Create category page**

In `app/collections/[category]/page.tsx`:

```typescript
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
```

**Step 2: Test category pages**

Run: Navigate to http://localhost:3000/collections/rings
Expected: Category page shows filtered products

**Step 3: Commit category pages**

```bash
git add app/collections/
git commit -m "feat: add category pages with filtered products"
```

---

## Task 16: Add Mobile Menu

**Files:**
- Modify: `components/layout/Header.tsx`

**Step 1: Add mobile menu to header**

In `components/layout/Header.tsx`, replace entire file:

```typescript
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-gray">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-semibold tracking-tight">
              OWL & STONE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/shop" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Shop All
            </Link>
            <Link href="/collections/rings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Rings
            </Link>
            <Link href="/collections/necklaces" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Necklaces
            </Link>
            <Link href="/collections/earrings" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Earrings
            </Link>
            <Link href="/collections/bracelets" className="text-sm font-medium hover:text-accent-gold transition-colors">
              Bracelets
            </Link>
          </nav>

          {/* Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-neutral-gray">
            <div className="flex flex-col space-y-4">
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Shop All
              </Link>
              <Link
                href="/collections/rings"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Rings
              </Link>
              <Link
                href="/collections/necklaces"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Necklaces
              </Link>
              <Link
                href="/collections/earrings"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Earrings
              </Link>
              <Link
                href="/collections/bracelets"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium hover:text-accent-gold transition-colors"
              >
                Bracelets
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
```

**Step 2: Test mobile menu**

Run: Resize browser to mobile width and test menu toggle
Expected: Mobile menu opens and closes properly

**Step 3: Commit mobile menu**

```bash
git add components/layout/Header.tsx
git commit -m "feat: add responsive mobile menu to header"
```

---

## Task 17: Final Testing and README

**Files:**
- Create: `README.md`

**Step 1: Create README**

In `README.md`:

```markdown
# OWL & STONE - Luxury Jewelry E-Commerce

A modern, production-ready luxury jewelry e-commerce demo built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- **Full-Screen Video Hero** - Stunning homepage with autoplay background video
- **Product Catalog** - Browse all jewelry with beautiful product cards
- **Category Pages** - Filter by rings, necklaces, earrings, and bracelets
- **Product Details** - Detailed product pages with variant selection
- **Shopping Cart** - Add to cart with localStorage persistence
- **Checkout Flow** - Complete checkout experience (demo mode)
- **Responsive Design** - Mobile-first design that works beautifully on all devices
- **Modern Stack** - Next.js App Router, Server Components, TypeScript

## Tech Stack

- **Framework:** Next.js 14.2+
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3.4+
- **State Management:** React Context API
- **Data:** Mock JSON data (easily replaceable with real API)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
jewel/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── layout/            # Header, Footer
│   ├── home/              # Homepage components
│   ├── product/           # Product components
│   └── cart/              # Cart components
├── lib/
│   ├── data/              # Mock data (products, categories)
│   ├── context/           # React Context (CartContext)
│   └── types/             # TypeScript types
└── public/                # Static assets

```

## Adding Real Images

To add product images:

1. Place images in `public/images/products/`
2. Update the `images` array in `lib/data/products.json`
3. Images will automatically be optimized by Next.js

For the hero video:

1. Place video file in `public/videos/hero.mp4`
2. Uncomment the video tag in `components/home/VideoHero.tsx`

## Customization

### Brand Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: "#1a1a1a",
  accent: {
    gold: "#d4af37",
    bronze: "#cd7f32",
  },
}
```

### Mock Data

Edit `lib/data/products.json` to add or modify products.

## Building for Production

```bash
npm run build
npm start
```

## Future Enhancements

- Connect to real backend API
- Implement authentication with NextAuth
- Integrate payment processing (Stripe, PayPal)
- Add product search and advanced filters
- Implement wishlist functionality
- Add user accounts and order history
- Set up CMS for content management

## License

This is a demo project for client presentation purposes.

## Contact

For questions or inquiries, please contact the development team.
```

**Step 2: Run final build test**

Run: `npm run build`
Expected: Build completes successfully with no errors

**Step 3: Test production build**

Run: `npm start`
Expected: Production server starts and site works correctly

**Step 4: Commit README and final changes**

```bash
git add README.md
git commit -m "docs: add comprehensive README with setup instructions

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>"
```

---

## Summary

This implementation plan creates a complete, production-ready luxury jewelry e-commerce demo with:

✅ Next.js 14 App Router with TypeScript
✅ Full-screen video hero homepage
✅ Product catalog with categories
✅ Shopping cart with localStorage
✅ Checkout flow (demo mode)
✅ Responsive mobile design
✅ Custom Tailwind theme
✅ Mock data architecture
✅ Ready for real images and video

**Total Tasks:** 17
**Estimated Time:** 3-4 hours for full implementation
**Result:** Production-ready demo site for client presentation
