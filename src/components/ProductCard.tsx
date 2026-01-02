import React, { useState } from 'react';
import { Star, Heart, Minus, Plus, Loader2 } from 'lucide-react';
import { Product } from '../types';
import { Button, Badge } from './ui';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
    onViewReviews?: (product: Product) => void;
    isWishlisted?: boolean;
    onToggleWishlist?: (product: Product) => void;
    onProductClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
    product,
    onAddToCart,
    onViewReviews,
    isWishlisted,
    onToggleWishlist,
    onProductClick
}) => {
    const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
    const [quantity, setQuantity] = useState(1);
    const [isHovered, setIsHovered] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    const displayImage = selectedColor?.image || product.image;
    const inStock = product.inStock !== false;

    const handleCardClick = (e: React.MouseEvent) => {
        // Prevent navigation if clicking specific controls
        // We must escape the forward slash in the class name for querySelector/closest
        if (
            (e.target as HTMLElement).closest('button') ||
            (e.target as HTMLElement).closest('.group\\/rating')
        ) {
            return;
        }
        if (onProductClick) {
            onProductClick(product);
        }
    };

    const handleAddToCartClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isAdding) return;

        setIsAdding(true);

        // Simulate network request / processing delay
        setTimeout(() => {
            onAddToCart(product, selectedColor?.name, selectedSize || undefined, quantity);
            setQuantity(1);
            setIsAdding(false);
        }, 600);
    };

    return (
        <div
            className="group relative flex flex-col h-full cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setQuantity(1); }}
            onClick={handleCardClick}
        >
            {/* Image Container */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 rounded-sm">
                <img
                    src={displayImage}
                    alt={product.name}
                    className={`h-full w-full object-cover object-center transition-all duration-700 ease-out 
            ${isHovered ? 'scale-105' : 'scale-100'} 
            ${!inStock ? 'grayscale opacity-60' : ''}`}
                />

                {/* Overlay Gradient (Subtle) */}
                <div className={`absolute inset-0 bg-black/0 transition-colors duration-300 ${isHovered ? 'bg-black/5' : ''}`} />

                {/* Wishlist Button - Top Right */}
                {onToggleWishlist && (
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onToggleWishlist(product);
                        }}
                        className={`absolute top-3 right-3 p-2 rounded-full bg-white/90 text-black shadow-sm z-20 transition-all duration-300 
                    ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} 
                    hover:bg-black hover:text-white`}
                        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current text-red-500' : 'fill-none'}`} />
                    </button>
                )}

                {/* Out of Stock Overlay */}
                {!inStock && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Badge className="bg-white/80 !text-gray-900 !px-4 !py-2 shadow-sm !text-xs !font-bold">
                            Sold Out
                        </Badge>
                    </div>
                )}

                {/* Quick Add Bar - Slides up */}
                {inStock && (
                    <div className={`absolute bottom-0 left-0 right-0 p-3 transition-transform duration-300 ease-out transform ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
                        <div className="flex items-center shadow-lg rounded-sm overflow-hidden ring-1 ring-black/5">
                            {/* Quantity Selector */}
                            <div className="flex items-center bg-white h-11 border-r border-gray-100">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setQuantity(Math.max(1, quantity - 1)); }}
                                    className="h-full px-3 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors"
                                    disabled={isAdding}
                                >
                                    <Minus size={14} />
                                </button>
                                <span className="w-6 text-center text-sm font-medium text-gray-900">{quantity}</span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setQuantity(quantity + 1); }}
                                    className="h-full px-3 text-gray-500 hover:text-black hover:bg-gray-50 transition-colors"
                                    disabled={isAdding}
                                >
                                    <Plus size={14} />
                                </button>
                            </div>

                            {/* Add to Cart Button */}
                            <Button
                                onClick={handleAddToCartClick}
                                disabled={isAdding}
                                className="flex-1 !h-11 !px-0 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 disabled:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                            >
                                {isAdding ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <span>Add</span>
                                )}
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div className="mt-3 flex-1 flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <h3 className="text-sm font-medium text-gray-900 leading-tight group-hover:underline decoration-1 underline-offset-4 decoration-gray-300 transition-all">{product.name}</h3>
                        <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{product.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">${product.price}</span>
                </div>

                {/* Rating (Clickable) */}
                <div
                    className="flex items-center gap-1 cursor-pointer group/rating w-fit mt-1"
                    onClick={(e) => {
                        if (onViewReviews) { e.stopPropagation(); onViewReviews(product); }
                    }}
                >
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < (product.rating || 5) ? 'fill-black text-black' : 'fill-gray-200 text-gray-200'}`} />
                        ))}
                    </div>
                    {product.reviewCount && (
                        <span className="text-xs text-gray-400 group-hover/rating:text-gray-900 transition-colors">({product.reviewCount})</span>
                    )}
                </div>

                {/* Separator / Spacer */}
                <div className="h-2"></div>

                {/* Options Row */}
                {(product.colors?.length || product.sizes?.length) && (
                    <div className="mt-auto flex flex-col gap-3">
                        {/* Colors */}
                        {product.colors && product.colors.length > 0 && (
                            <div className="flex items-center gap-2">
                                {product.colors.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={(e) => { e.stopPropagation(); setSelectedColor(color); }}
                                        className={`w-7 h-7 rounded-sm transition-all duration-200 ring-1 ring-offset-1 border border-gray-100
                            ${selectedColor?.name === color.name ? 'ring-gray-900 scale-100 shadow-sm' : 'ring-transparent hover:ring-gray-300'}`}
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    />
                                ))}
                                <span className="text-xs text-gray-500 ml-1">{selectedColor?.name}</span>
                            </div>
                        )}

                        {/* Sizes */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        disabled={!inStock}
                                        onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }}
                                        className={`min-w-[1.75rem] h-7 px-2 flex items-center justify-center text-[11px] font-medium border rounded-sm transition-all duration-200
                            ${!inStock ? 'opacity-40 cursor-not-allowed border-gray-100 bg-gray-50 text-gray-400' :
                                                selectedSize === size
                                                    ? 'border-black bg-black text-white shadow-sm'
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;