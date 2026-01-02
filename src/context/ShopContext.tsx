import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, CartItem } from '../types';

interface ShopContextType {
    cartItems: CartItem[];
    wishlistItems: Product[];
    isCartOpen: boolean;
    addToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, delta: number) => void;
    toggleWishlist: (product: Product) => void;
    setIsCartOpen: (isOpen: boolean) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const useShop = () => {
    const context = useContext(ShopContext);
    if (!context) {
        throw new Error('useShop must be used within a ShopProvider');
    }
    return context;
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product: Product, color?: string, size?: string, quantity: number = 1) => {
        // If not specified, default to the first available option
        const finalColor = color || product.colors?.[0]?.name;
        const finalSize = size || product.sizes?.[0];

        setCartItems(prev => {
            const existingIndex = prev.findIndex(item =>
                item.id === product.id &&
                item.selectedColor === finalColor &&
                item.selectedSize === finalSize
            );

            if (existingIndex >= 0) {
                const newItems = [...prev];
                newItems[existingIndex] = {
                    ...newItems[existingIndex],
                    quantity: newItems[existingIndex].quantity + quantity
                };
                return newItems;
            }

            return [...prev, {
                ...product,
                quantity: quantity,
                selectedColor: finalColor,
                selectedSize: finalSize
            }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id: number) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id: number, delta: number) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQuantity = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQuantity };
            }
            return item;
        }));
    };

    const toggleWishlist = (product: Product) => {
        setWishlistItems(prev => {
            if (prev.some(item => item.id === product.id)) {
                return prev.filter(item => item.id !== product.id);
            }
            return [...prev, product];
        });
    };

    return (
        <ShopContext.Provider
            value={{
                cartItems,
                wishlistItems,
                withlistItems: wishlistItems, // Typo fallback if needed anywhere
                isCartOpen,
                addToCart,
                removeFromCart,
                updateQuantity,
                toggleWishlist,
                setIsCartOpen
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};
