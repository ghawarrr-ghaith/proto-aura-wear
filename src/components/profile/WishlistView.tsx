import React from 'react';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { Product } from '../../types';
import { Card, Button } from '../ui';

interface WishlistViewProps {
    wishlistItems: Product[];
    onAddToCart: (product: Product) => void;
    onRemoveFromWishlist: (product: Product) => void;
}

const WishlistView: React.FC<WishlistViewProps> = ({
    wishlistItems,
    onAddToCart,
    onRemoveFromWishlist
}) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <h3 className="text-xl font-light text-gray-900 tracking-wide uppercase mb-6">My Wishlist</h3>
            {wishlistItems.length === 0 ? (
                <Card className="bg-gray-50 border-none p-12 text-center">
                    <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-6">Your wishlist is empty.</p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {wishlistItems.map((item) => (
                        <Card key={item.id} hover className="p-4 flex gap-4">
                            <div className="w-24 h-32 bg-gray-100 flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 flex flex-col justify-between py-1">
                                <div>
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</h4>
                                        <button
                                            onClick={() => onRemoveFromWishlist(item)}
                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <p className="text-xs text-gray-500 uppercase mt-1">{item.category}</p>
                                    <p className="text-sm font-medium text-gray-900 mt-2">${item.price}</p>
                                </div>
                                <Button
                                    onClick={() => onAddToCart(item)}
                                    size="sm"
                                    className="flex items-center justify-center space-x-2 w-full"
                                >
                                    <ShoppingBag className="h-3 w-3" />
                                    <span>Add to Bag</span>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WishlistView;
