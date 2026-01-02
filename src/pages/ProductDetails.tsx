import React from 'react';
import ProductPage from './ProductPage';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../mocks/products';
import { Product } from '../types';

interface ProductDetailsProps {
    product: Product;
    onBack: () => void;
    onProductClick: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onBack, onProductClick }) => {
    const { addToCart, wishlistItems, toggleWishlist, cartItems } = useShop();

    return (
        <ProductPage
            product={product}
            onAddToCart={addToCart}
            onBack={onBack}
            isWishlisted={wishlistItems.some(item => item.id === product.id)}
            onToggleWishlist={toggleWishlist}
            cartItems={cartItems}
            allProducts={PRODUCTS}
            onProductClick={onProductClick}
        />
    );
};

export default ProductDetails;
