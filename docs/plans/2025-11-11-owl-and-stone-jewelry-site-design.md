# OWL & STONE Jewelry E-Commerce Site - Design Document

**Date:** 2025-11-11
**Purpose:** High-fidelity demo/prototype for client presentation
**Tech Stack:** Next.js 14+ (App Router), React, TypeScript, Tailwind CSS, Shadcn/ui

## Overview

OWL & STONE is a luxury jewelry e-commerce site for a brick-and-mortar business transitioning online. This demo showcases a modern, production-ready architecture with mock data to demonstrate the full customer experience across desktop and mobile.

## Brand Identity

- **Name:** OWL & STONE
- **Positioning:** High-end, tech-forward luxury jewelry
- **Symbolism:** Owl represents wisdom, sophistication, and timeless elegance
- **Aesthetic:** Modern luxury with clean lines, elegant typography, and premium feel

## Architecture

### Tech Stack
- **Framework:** Next.js 14+ with App Router
- **Rendering:** Server Components (default) + Client Components (interactive features)
- **Styling:** Tailwind CSS with custom jewelry-focused design system
- **Components:** Shadcn/ui base + custom jewelry components
- **Language:** TypeScript for type safety
- **State:** React Context for cart, localStorage for persistence

### Project Structure
```
jewel/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (header, footer)
│   ├── page.tsx                 # Homepage (hero, featured collections)
│   ├── shop/
│   │   ├── page.tsx            # Product catalog with filters
│   │   └── [slug]/page.tsx     # Individual product pages
│   ├── collections/
│   │   └── [category]/page.tsx # Category pages
│   ├── cart/page.tsx           # Shopping cart
│   ├── checkout/page.tsx       # Checkout flow
│   └── account/
│       ├── page.tsx            # Account dashboard
│       └── orders/page.tsx     # Order history
├── components/
│   ├── ui/                     # Reusable UI components
│   ├── product/                # Product-specific components
│   ├── cart/                   # Cart components
│   └── layout/                 # Layout components
├── lib/
│   ├── data/                   # Mock data
│   ├── utils/                  # Helper functions
│   └── types/                  # TypeScript types
└── public/
    └── images/                 # Product images, logos
```

## Design System

### Color Palette
- **Primary:** Deep charcoal (#1a1a1a)
- **Accent:** Luxe gold (#d4af37)
- **Secondary:** Warm bronze (#cd7f32)
- **Neutrals:** Warm white (#f8f8f8), soft grays
- **Highlight:** Deep emerald or sapphire blue for premium touches

### Typography
- **Headings:** Elegant serif (Playfair Display or Cormorant)
- **Body:** Clean sans-serif (Inter or Montserrat)
- **Logo:** Premium custom font balancing modern + timeless

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions on mobile
- Optimized images with Next.js Image component

## Key Features

### 1. Homepage
- **Hero:** Full-screen autoplay video background showing jewelry craftsmanship
  - Video overlay with OWL & STONE logo
  - Tagline: "Wisdom in Every Stone" or "Where Craft Meets Elegance"
  - Primary CTA: "Explore Collection"
  - Scroll indicator for engagement
- **Featured Collections:** Grid showcasing main categories
- **USPs:** Free shipping, lifetime warranty, ethically sourced
- **Testimonials:** Customer reviews with photos
- **Newsletter signup:** Email capture

### 2. Product Catalog (/shop)
- **Filters:** Sidebar with price range, metal type, stone type, category
- **Sort:** Price (low/high), newest, most popular
- **Search:** Live search with suggestions
- **Product Grid:** Responsive cards with hover effects
- **Quick View:** Modal preview without leaving page

### 3. Product Pages
- **Gallery:** Multiple images with zoom, 360° view placeholder
- **Details:** Name, price, description, materials, dimensions
- **Selectors:** Size, metal type, quantity
- **CTAs:** Add to Cart (prominent), Add to Wishlist
- **Related Products:** Carousel at bottom
- **Trust Signals:** Free returns, secure checkout badges

### 4. Shopping Cart
- **Mini Cart:** Slide-out drawer from header
- **Full Cart Page:** Detailed view with ability to update quantities
- **Summary:** Subtotal, estimated shipping, total
- **Promo Codes:** Input field for discounts
- **CTA:** Proceed to Checkout

### 5. Checkout
- **Multi-Step:** Shipping → Payment → Review
- **Forms:** Address, contact info, payment details (mock)
- **Summary:** Order review sidebar
- **Security:** Trust badges, SSL indicators

### 6. Account Features
- **Dashboard:** Order history, saved addresses, wishlists
- **Order Tracking:** Mock order statuses
- **Profile:** Edit account details

## Mock Data Strategy

### Product Schema
```typescript
{
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets'
  materials: string[] // e.g., ["14k gold", "diamond"]
  inStock: boolean
  variants: {
    sizes?: string[]
    metals?: string[]
  }
}
```

### Data Files
- `lib/data/products.json` - 20-30 diverse products
- `lib/data/categories.json` - Category metadata
- `lib/data/collections.json` - Curated collections
- `lib/data/users.json` - Mock user accounts

### State Management
- Cart: React Context + localStorage persistence
- Wishlist: React Context + localStorage
- User session: Mock authentication (no real backend)

## Key User Flows

1. **Browse & Purchase:**
   Landing → Shop → Apply Filters → Product Detail → Add to Cart → Checkout → Confirmation

2. **Quick Purchase:**
   Landing → Featured Product → Quick View → Add to Cart → Checkout

3. **Discovery:**
   Landing → Collection → Category Browse → Product Detail

4. **Account Management:**
   Sign In → Dashboard → View Orders → Update Profile

## Performance Considerations

- **Images:** Next.js Image optimization, lazy loading, WebP format
- **Video:** Compressed hero video, mobile-friendly version
- **Code Splitting:** Automatic with Next.js App Router
- **SEO:** Server-side rendering, proper meta tags, structured data
- **Accessibility:** ARIA labels, keyboard navigation, color contrast

## Future Extensibility

This demo is designed for easy transition to production:
- Replace mock data with real API calls
- Add authentication with NextAuth or similar
- Integrate payment processor (Stripe, PayPal)
- Connect inventory management system
- Add CMS for content management
- Implement real order processing backend

## Success Metrics (for demo)

- Responsive across all devices
- Fast load times (<2s initial load)
- Smooth interactions and animations
- Professional, luxury brand aesthetic
- All features functionally demonstrated with mock data
