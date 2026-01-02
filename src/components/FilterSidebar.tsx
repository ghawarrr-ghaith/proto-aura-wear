import React from 'react';

interface FilterSidebarProps {
    show: boolean;
    categories: string[];
    colors: string[];
    activeCategory: string;
    setActiveCategory: (category: string) => void;
    activeColor: string;
    setActiveColor: (color: string) => void;
    maxPrice: number;
    setMaxPrice: (price: number) => void;
    onClear: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
    show,
    categories,
    colors,
    activeCategory,
    setActiveCategory,
    activeColor,
    setActiveColor,
    maxPrice,
    setMaxPrice,
    onClear
}) => {
    return (
        <aside className={`${show ? 'block' : 'hidden'} lg:block space-y-10 mb-8 lg:mb-0`}>

            {/* Category Filter */}
            <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Category</h3>
                <ul className="space-y-3">
                    {categories.map((category) => (
                        <li key={category}>
                            <button
                                onClick={() => setActiveCategory(category)}
                                className={`text-sm transition-colors ${activeCategory === category
                                        ? 'text-black font-medium border-b border-black pb-0.5'
                                        : 'text-gray-500 hover:text-black'
                                    }`}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price Filter */}
            <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Max Price</h3>
                <div className="flex items-center justify-between text-sm text-gray-900 mb-2">
                    <span>$0</span>
                    <span className="font-medium">${maxPrice}</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="200"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
            </div>

            {/* Color Filter */}
            <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Color</h3>
                <ul className="space-y-3">
                    {colors.map((color) => (
                        <li key={color}>
                            <button
                                onClick={() => setActiveColor(color)}
                                className={`text-sm transition-colors flex items-center ${activeColor === color
                                        ? 'text-black font-medium'
                                        : 'text-gray-500 hover:text-black'
                                    }`}
                            >
                                <span className={`w-2 h-2 rounded-full mr-2 ${activeColor === color ? 'bg-black' : 'bg-transparent border border-gray-300'}`}></span>
                                {color}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Reset Button */}
            {(activeCategory !== 'All' || activeColor !== 'All' || maxPrice !== 200) && (
                <button
                    onClick={onClear}
                    className="text-xs text-gray-400 hover:text-black underline decoration-gray-300 underline-offset-4 transition-colors uppercase tracking-wide"
                >
                    Clear All
                </button>
            )}
        </aside>
    );
};

export default FilterSidebar;
