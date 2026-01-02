import React from 'react';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onProfileClick: () => void;
  onHomeClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onProfileClick, onHomeClick }) => {
  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button className="p-2 -ml-2 mr-4 md:hidden text-gray-900 hover:text-gray-600">
              <Menu className="h-5 w-5" />
            </button>
            <button onClick={onHomeClick} className="text-xl font-bold tracking-widest text-gray-900 uppercase focus:outline-none">
              Aura
            </button>
            <div className="hidden md:flex ml-12 space-x-10">
              <button onClick={onHomeClick} className="text-sm uppercase tracking-wide text-gray-500 hover:text-black transition-colors">New</button>
              <button onClick={onHomeClick} className="text-sm uppercase tracking-wide text-gray-500 hover:text-black transition-colors">Men</button>
              <button onClick={onHomeClick} className="text-sm uppercase tracking-wide text-gray-500 hover:text-black transition-colors">Women</button>
              <button onClick={onHomeClick} className="text-sm uppercase tracking-wide text-gray-500 hover:text-black transition-colors">Objects</button>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden sm:flex items-center group">
              <Search className="h-4 w-4 text-gray-400 group-hover:text-black transition-colors" />
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent border-b border-transparent focus:border-gray-300 text-sm ml-2 w-24 focus:w-48 placeholder-gray-400 text-gray-900 outline-none transition-all duration-300"
              />
            </div>
            
            <button 
              onClick={onProfileClick}
              className="p-2 text-gray-900 hover:text-gray-600 transition-colors"
              title="My Account"
            >
              <User className="h-5 w-5" />
            </button>

            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-900 hover:text-gray-600 transition-colors"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center h-4 w-4 text-[10px] font-bold leading-none text-white bg-black rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;