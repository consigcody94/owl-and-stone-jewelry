<div align="center">

<!-- Animated Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=24,26,28&height=200&section=header&text=💎%20OWL%20%26%20STONE&fontSize=70&fontColor=fff&animation=twinkling&fontAlignY=35&desc=Luxury%20Jewelry%20E-Commerce%20Experience&descAlignY=55&descSize=18"/>

<br/>

<!-- Badges Row 1 -->
<p>
<a href="#"><img src="https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js"/></a>
<a href="#"><img src="https://img.shields.io/badge/TypeScript-5+-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/></a>
<a href="#"><img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind"/></a>
</p>

<!-- Badges Row 2 -->
<p>
<img src="https://img.shields.io/badge/Video_Hero-✓-d4af37?style=flat-square" alt="Video"/>
<img src="https://img.shields.io/badge/Shopping_Cart-✓-cd7f32?style=flat-square" alt="Cart"/>
<img src="https://img.shields.io/badge/Responsive-✓-1a1a1a?style=flat-square" alt="Responsive"/>
<img src="https://img.shields.io/badge/App_Router-✓-000000?style=flat-square" alt="Router"/>
</p>

<br/>

<!-- Tagline Box -->
<table>
<tr>
<td>

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║   💎  OWL & STONE: Where elegance meets craftsmanship                       ║
║                                                                              ║
║       🎬  Full-screen video hero with autoplay                              ║
║       🛒  Complete shopping cart with localStorage                           ║
║       📱  Mobile-first responsive design                                     ║
║       ⚡  Next.js App Router with Server Components                          ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

</td>
</tr>
</table>

<br/>

<!-- Quick Links -->
[**🚀 Quick Start**](#-getting-started) · [**✨ Features**](#-features) · [**🎨 Customization**](#-customization) · [**📁 Structure**](#-project-structure)

<br/>

</div>

---

<br/>

## ✨ Features

```
┌─────────────────────────────────────────────────────────────────┐
│                    E-COMMERCE FEATURES                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🎬  VIDEO HERO                                                 │
│      Stunning full-screen autoplay background                   │
│                                                                 │
│  🛍️  PRODUCT CATALOG                                            │
│      Beautiful product cards with hover effects                 │
│                                                                 │
│  📂  CATEGORY PAGES                                             │
│      Rings, necklaces, earrings, bracelets                     │
│                                                                 │
│  🔍  PRODUCT DETAILS                                            │
│      Variant selection, zoom, specifications                    │
│                                                                 │
│  🛒  SHOPPING CART                                              │
│      Add to cart with localStorage persistence                  │
│                                                                 │
│  💳  CHECKOUT FLOW                                              │
│      Complete checkout experience (demo mode)                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Color Palette

<div align="center">

| Color | Hex | Meaning |
|:------|:----|:--------|
| **Primary Black** | `#1a1a1a` | Elegance and sophistication |
| **Accent Gold** | `#d4af37` | Luxury and prestige |
| **Accent Bronze** | `#cd7f32` | Warmth and craftsmanship |

</div>

<br/>

---

<br/>

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/consigcody94/owl-and-stone.git
cd owl-and-stone

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

<br/>

---

<br/>

## 📁 Project Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                    PROJECT ARCHITECTURE                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  owl-and-stone/                                                 │
│  ├── app/                    # Next.js App Router              │
│  │   ├── page.tsx           # Homepage with video hero         │
│  │   ├── shop/              # Product listing & details        │
│  │   ├── collections/       # Category pages                   │
│  │   ├── cart/              # Shopping cart                    │
│  │   └── checkout/          # Checkout flow                    │
│  │                                                              │
│  ├── components/             # React components                │
│  │   ├── layout/            # Header, Footer                   │
│  │   ├── home/              # VideoHero, Featured              │
│  │   ├── product/           # ProductCard, Gallery             │
│  │   └── cart/              # CartItem, CartSummary            │
│  │                                                              │
│  ├── lib/                                                       │
│  │   ├── data/              # products.json, categories        │
│  │   ├── context/           # CartContext                      │
│  │   └── types/             # TypeScript definitions           │
│  │                                                              │
│  └── public/                 # Static assets                   │
│      ├── images/products/   # Product images                   │
│      └── videos/            # Hero video                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

<br/>

---

<br/>

## 🎨 Customization

### Brand Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: "#1a1a1a",
  accent: {
    gold: "#d4af37",
    bronze: "#cd7f32",
  },
}
```

### Adding Products

Edit `lib/data/products.json`:

```json
{
  "id": "ring-001",
  "name": "Diamond Eternity Ring",
  "price": 2499,
  "category": "rings",
  "images": ["/images/products/ring-001.jpg"]
}
```

### Hero Video

1. Place video in `public/videos/hero.mp4`
2. Uncomment video tag in `components/home/VideoHero.tsx`

<br/>

---

<br/>

## 📝 Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

<br/>

---

<br/>

## 🔮 Future Enhancements

```
┌─────────────────────────────────────────────────────────────────┐
│                    ROADMAP                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ☐  Backend API integration                                    │
│  ☐  NextAuth authentication                                    │
│  ☐  Stripe/PayPal payment processing                           │
│  ☐  Product search and advanced filters                        │
│  ☐  Wishlist functionality                                      │
│  ☐  User accounts and order history                            │
│  ☐  CMS for content management                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

<br/>

---

<br/>

## 📄 License

<div align="center">

Demo project for client presentation purposes.

**© Owl & Stone**

</div>

<br/>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=24,26,28&height=100&section=footer"/>

<br/>

**💎 Owl & Stone** — *Where elegance meets craftsmanship*

<br/>

*"True luxury is attention to detail."*

<br/>

[⬆ Back to Top](#-owl--stone)

</div>
