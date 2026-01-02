export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  colors?: ProductColor[];
  sizes?: string[];
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled';
  total: number;
  items: {
    name: string;
    image: string;
    quantity: number;
    price: number;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  date: string;
  comment: string;
}