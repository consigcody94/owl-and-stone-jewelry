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
│   ├── page.tsx           # Homepage
│   ├── shop/              # Product listing and detail pages
│   ├── collections/       # Category pages
│   ├── cart/              # Shopping cart
│   └── checkout/          # Checkout flow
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
