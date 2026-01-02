import React, { useState, useEffect } from 'react';
import { Star, Heart, ArrowLeft } from 'lucide-react';
import { Product, CartItem } from '../types';
import ReviewsSection from '../components/ReviewsSection';
import Recommendations from '../components/Recommendations';
import ColorSelector from '../components/product/ColorSelector';
import SizeSelector from '../components/product/SizeSelector';
import QuantitySelector from '../components/product/QuantitySelector';
import ProductInfoTabs from '../components/product/ProductInfoTabs';
import { Button, Badge } from '../components/ui';

interface ProductPageProps {
    product: Product;
    onAddToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
    onBack: () => void;
    isWishlisted: boolean;
    onToggleWishlist: (product: Product) => void;
    cartItems: CartItem[];
    allProducts: Product[];
    onProductClick: (product: Product) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({
    product,
    onAddToCart,
    onBack,
    isWishlisted,
    onToggleWishlist,
    cartItems,
    allProducts,
    onProductClick
}) => {
    // Reset state when product changes
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'details' | 'shipping' | 'returns'>('details');

    useEffect(() => {
        setSelectedColor(product.colors?.[0] || null);
        setSelectedSize(product.sizes?.[0] || null);
        setQuantity(1);
        window.scrollTo(0, 0);
    }, [product]);

    const displayImage = selectedColor?.image || product.image;
    const inStock = product.inStock !== false;

    return (
        <div className="min-h-screen bg-white animate-fade-in">
            {/* Breadcrumb / Back Navigation */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onBack}
                    className="group !p-0 !no-underline flex items-center text-gray-500 hover:text-black"
                >
                    <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Collection
                </Button>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                    {/* Left Column: Images */}
                    <div className="space-y-4">
                        <div className="aspect-[3/4] w-full bg-gray-100 rounded-sm overflow-hidden relative">
                            <img
                                src={displayImage}
                                alt={product.name}
                                className={`w-full h-full object-cover object-center transition-all duration-500 ${!inStock ? 'grayscale opacity-75' : ''}`}
                            />
                            {!inStock && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Badge className="!bg-white/90 !text-gray-900 !px-6 !py-3 shadow-md !text-sm !font-bold">
                                        Sold Out
                                    </Badge>
                                </div>
                            )}
                        </div>
                        {/* Thumbnail Gallery */}
                        {product.colors && product.colors.length > 0 && (
                            <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
                                {product.colors.map((color, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedColor(color)}
                                        className={`flex-shrink-0 w-24 aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden border-2 transition-all ${selectedColor?.name === color.name ? 'border-black' : 'border-transparent'}`}
                                    >
                                        <img src={color.image || product.image} alt={color.name} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Details */}
                    <div className="flex flex-col pt-2">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-light text-gray-900 tracking-tight mb-2">{product.name}</h1>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide">{product.category}</p>
                                </div>
                                <p className="text-2xl font-medium text-gray-900">${product.price}</p>
                            </div>

                            <div className="flex items-center space-x-4 mt-4">
                                <div className="flex text-black">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < (product.rating || 5) ? 'fill-black' : 'text-gray-300'}`} />
                                    ))}
                                </div>
                                <a href="#reviews" className="text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 hover:text-black">
                                    {product.reviewCount} Reviews
                                </a>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed mb-8 font-light">
                            {product.description}
                        </p>

                        <div className="h-px bg-gray-100 w-full mb-8" />

                        {/* Selectors */}
                        <div className="space-y-8 mb-8">
                            <ColorSelector
                                colors={product.colors || []}
                                selectedColor={selectedColor}
                                onSelect={setSelectedColor}
                            />

                            <SizeSelector
                                sizes={product.sizes || []}
                                selectedSize={selectedSize}
                                onSelect={setSelectedSize}
                                disabled={!inStock}
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 mb-8">
                            <QuantitySelector
                                quantity={quantity}
                                onIncrease={() => setQuantity(quantity + 1)}
                                onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
                                disabled={!inStock}
                            />

                            {/* Add Button */}
                            <Button
                                onClick={() => onAddToCart(product, selectedColor?.name, selectedSize || undefined, quantity)}
                                disabled={!inStock}
                                className="flex-1 h-12"
                            >
                                {inStock ? 'Add to Cart' : 'Out of Stock'}
                            </Button>

                            {/* Wishlist Button */}
                            <button
                                onClick={() => onToggleWishlist(product)}
                                className={`h-12 w-12 border border-gray-200 flex items-center justify-center rounded-sm transition-colors hover:border-black ${isWishlisted ? 'border-red-200 bg-red-50' : ''}`}
                            >
                                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
                            </button>
                        </div>

                        {/* Info Tabs */}
                        <ProductInfoTabs activeTab={activeTab} onTabChange={setActiveTab} />
                    </div>
                </div>
            </div>

            {/* Anchor for reviews */}
            <div id="reviews">
                <ReviewsSection product={product} />
            </div>

            <Recommendations
                cartItems={cartItems}
                allProducts={allProducts}
                onAddToCart={onAddToCart}
                wishlistItems={[]}
                onToggleWishlist={onToggleWishlist}
                onProductClick={onProductClick}
            />
        </div>
    );
};

export default ProductPage;