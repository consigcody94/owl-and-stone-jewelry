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
