import React, { useState, useMemo } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Recommendations from '../components/Recommendations';
import FilterSidebar from '../components/FilterSidebar';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../mocks/products';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types';

interface HomeProps {
    onProductClick: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onProductClick }) => {
    const { addToCart, wishlistItems, toggleWishlist, cartItems } = useShop();
    const [showFilters, setShowFilters] = useState(false);

    // Filter States
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeColor, setActiveColor] = useState('All');
    const [maxPrice, setMaxPrice] = useState(200);

    // Derived Data for Filters
    const categories = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))], []);
    const colors = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.flatMap(p => p.colors?.map(c => c.name) || []))).sort()], []);

    const filteredProducts = useMemo(() => {
        return PRODUCTS.filter(product => {
            const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
            const colorMatch = activeColor === 'All' || product.colors?.some(c => c.name === activeColor);
            const priceMatch = product.price <= maxPrice;
            return categoryMatch && colorMatch && priceMatch;
        });
    }, [activeCategory, activeColor, maxPrice]);

    const handleViewReviews = (product: Product) => {
        onProductClick(product);
    };

    return (
        <>
            <Hero />

            <div id="products" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 border-b border-gray-100 pb-6">
                    <h2 className="text-3xl font-light tracking-tight text-gray-900">Collection <span className="text-gray-400">2025</span></h2>

                    <div className="mt-4 md:mt-0 flex items-center justify-between w-full md:w-auto">
                        <button
                            className="lg:hidden flex items-center text-sm font-medium text-gray-700 hover:text-black mr-4"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter className="h-4 w-4 mr-2" />
                            Filters
                        </button>

                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-400">Sort:</span>
                            <select className="text-sm border-none bg-transparent font-medium text-gray-900 focus:ring-0 cursor-pointer uppercase tracking-wide">
                                <option>Featured</option>
                                <option>Newest</option>
                                <option>Price: Low to High</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="lg:grid lg:grid-cols-4 lg:gap-x-12 mt-8">
                    <FilterSidebar
                        show={showFilters}
                        categories={categories}
                        colors={colors}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                        activeColor={activeColor}
                        setActiveColor={setActiveColor}
                        maxPrice={maxPrice}
                        setMaxPrice={setMaxPrice}
                        onClear={() => {
                            setActiveCategory('All');
                            setActiveColor('All');
                            setMaxPrice(200);
                        }}
                    />

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={addToCart}
                                        onViewReviews={handleViewReviews}
                                        isWishlisted={wishlistItems.some(item => item.id === product.id)}
                                        onToggleWishlist={toggleWishlist}
                                        onProductClick={onProductClick}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-24 text-center">
                                <SlidersHorizontal className="h-12 w-12 text-gray-200 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                                <p className="mt-2 text-gray-500 max-w-sm">
                                    Try adjusting your filters to find what you're looking for.
                                </p>
                                <button
                                    onClick={() => {
                                        setActiveCategory('All');
                                        setActiveColor('All');
                                        setMaxPrice(200);
                                    }}
                                    className="mt-6 px-6 py-2 border border-black text-sm font-medium text-black hover:bg-black hover:text-white transition-colors uppercase tracking-widest"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Recommendations (Bottom of Home) */}
            <Recommendations
                cartItems={cartItems}
                allProducts={PRODUCTS}
                onAddToCart={addToCart}
                wishlistItems={wishlistItems}
                onToggleWishlist={toggleWishlist}
            />

            {/* Minimal Newsletter Section */}
            <div className="bg-gray-50 py-24 border-t border-gray-100">
                <div className="max-w-xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-light text-gray-900 tracking-wide uppercase">
                        Join the list
                    </h2>
                    <p className="mt-4 text-sm text-gray-500 font-light">
                        Receive early access to new collections and exclusive archival releases.
                    </p>
                    <form className="mt-8">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="w-full px-4 py-3 bg-white border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-black focus:ring-0 transition-colors"
                                placeholder="EMAIL ADDRESS"
                            />
                            <button
                                type="submit"
                                className="w-full sm:w-auto px-8 py-3 border border-black text-base font-medium text-white bg-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase tracking-widest"
                            >
                                Subscribe
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Home;
