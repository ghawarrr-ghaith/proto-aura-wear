import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Essential Oversized Tee',
    price: 35,
    category: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop',
    description: 'Heavyweight cotton blend for a relaxed drape. The perfect foundation.',
    colors: [
      { name: 'White', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop' },
      { name: 'Black', hex: '#000000', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1587&auto=format&fit=crop' },
      { name: 'Beige', hex: '#F5F5DC' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviewCount: 124
  },
  {
    id: 2,
    name: 'Utility Cargo Pants',
    price: 85,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1588&auto=format&fit=crop',
    description: 'Functional pockets meet sleek modern tailoring.',
    colors: [
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Black', hex: '#000000' }
    ],
    sizes: ['28', '30', '32', '34', '36'],
    rating: 4.6,
    reviewCount: 89,
    inStock: false
  },
  {
    id: 3,
    name: 'Midnight Bomber Jacket',
    price: 120,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1636&auto=format&fit=crop',
    description: 'Classic silhouette updated with water-resistant nylon.',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Navy', hex: '#000080' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviewCount: 56
  },
  {
    id: 4,
    name: 'Minimalist Sneaker',
    price: 95,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1625&auto=format&fit=crop',
    description: 'Full-grain leather upper with a comfortable memory foam insole.',
    colors: [
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Grey', hex: '#808080' }
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    rating: 4.7,
    reviewCount: 210
  },
  {
    id: 5,
    name: 'Cable Knit Sweater',
    price: 75,
    category: 'Knitwear',
    image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=1572&auto=format&fit=crop',
    description: 'Soft merino wool blend in a timeless cable pattern.',
    colors: [
        { name: 'Cream', hex: '#FFFDD0' },
        { name: 'Charcoal', hex: '#36454F' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.5,
    reviewCount: 42
  },
  {
    id: 6,
    name: 'Oxford Button Down',
    price: 55,
    category: 'Shirts',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1588&auto=format&fit=crop',
    description: 'Crisp, tailored fit perfect for both casual and semi-formal.',
    colors: [
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Light Blue', hex: '#ADD8E6' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    reviewCount: 156
  },
  {
    id: 7,
    name: 'Tech Fleece Hoodie',
    price: 65,
    category: 'Activewear',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1587&auto=format&fit=crop',
    description: 'Lightweight warmth with articulated sleeves.',
    colors: [
        { name: 'Grey', hex: '#D3D3D3' },
        { name: 'Black', hex: '#000000' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviewCount: 98
  },
  {
    id: 8,
    name: 'Denim Trucker Jacket',
    price: 90,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1587&auto=format&fit=crop',
    description: 'Vintage wash denim with a modern, slightly cropped fit.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
    reviewCount: 75
  }
];
