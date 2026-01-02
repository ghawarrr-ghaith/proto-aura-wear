import React, { useEffect, useState } from 'react';
import { Product, CartItem } from '../types';
import ProductCard from './ProductCard';
import { Sparkles } from 'lucide-react';

interface RecommendationsProps {
  cartItems: CartItem[];
  allProducts: Product[];
  onAddToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
  wishlistItems?: Product[];
  onToggleWishlist?: (product: Product) => void;
  // Optional, if used in context where navigation is possible
  onProductClick?: (product: Product) => void;
}

const Recommendations: React.FC<RecommendationsProps> = ({
  cartItems,
  allProducts,
  onAddToCart,
  wishlistItems = [],
  onToggleWishlist,
  onProductClick
}) => {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Simple recommendation logic: exclude cart items and pick random products
    const cartProductIds = cartItems.map(item => item.id);
    const availableProducts = allProducts.filter(p => !cartProductIds.includes(p.id));

    // Shuffle and take first 4
    const shuffled = [...availableProducts].sort(() => Math.random() - 0.5);
    setRecommendedProducts(shuffled.slice(0, 4));
  }, [cartItems, allProducts]);

  // Don't render if no results
  if (recommendedProducts.length === 0) return null;

  return (
    <div className="bg-white py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 mb-10">
          <Sparkles className="h-4 w-4 text-gray-900" />
          <h2 className="text-xl font-light tracking-tight text-gray-900 uppercase">
            {cartItems.length > 0 ? "You Might Also Like" : "Featured Products"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8 animate-fade-in">
          {recommendedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isWishlisted={wishlistItems.some(item => item.id === product.id)}
              onToggleWishlist={onToggleWishlist}
              onProductClick={onProductClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;