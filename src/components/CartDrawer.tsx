import React from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: number) => void;
  onUpdateQuantity: (id: number, delta: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemoveItem,
  onUpdateQuantity
}) => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-white/80 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`absolute inset-y-0 right-0 max-w-md w-full flex pl-10 transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="w-full h-full flex flex-col bg-white border-l border-gray-100 shadow-[0_0_40px_-15px_rgba(0,0,0,0.1)]">
          
          <div className="flex items-center justify-between p-8">
            <h2 className="text-xl font-light text-gray-900 tracking-wide">Cart <span className="text-gray-400 text-sm ml-2">({cartItems.length})</span></h2>
            <button onClick={onClose} className="text-gray-400 hover:text-black transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-8">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <p className="text-gray-400 font-light">Your shopping bag is empty.</p>
                <button 
                  onClick={onClose}
                  className="text-black text-sm uppercase tracking-widest border-b border-black pb-1 hover:border-transparent transition-all"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {cartItems.map((item, index) => (
                  <li key={`${item.id}-${item.selectedColor || 'def'}-${item.selectedSize || 'def'}-${index}`} className="py-8 flex">
                    <div className="h-28 w-20 flex-shrink-0 overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="ml-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3 className="font-normal">{item.name}</h3>
                          <p className="font-light">${item.price * item.quantity}</p>
                        </div>
                        <p className="mt-1 text-xs text-gray-500 uppercase tracking-wide">{item.category}</p>
                        <div className="mt-1 flex space-x-3 text-xs text-gray-400 font-light">
                            {item.selectedColor && (
                              <span>Color: {item.selectedColor}</span>
                            )}
                            {item.selectedSize && (
                              <span>Size: {item.selectedSize}</span>
                            )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <button 
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="text-gray-400 hover:text-black"
                            >
                                <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-sm font-light text-gray-900 w-4 text-center">{item.quantity}</span>
                            <button 
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="text-gray-400 hover:text-black"
                            >
                                <Plus className="h-3 w-3" />
                            </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-xs text-gray-400 hover:text-red-500 transition-colors underline decoration-transparent hover:decoration-red-500 underline-offset-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-8 bg-white">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p className="font-normal">Subtotal</p>
                <p className="font-normal">${subtotal.toFixed(2)}</p>
              </div>
              <p className="mt-1 text-xs text-gray-400 mb-6">
                Taxes and shipping calculated at checkout.
              </p>
              <button
                className="w-full flex justify-center items-center px-6 py-4 border border-transparent text-sm font-medium text-white bg-black hover:bg-gray-900 transition-colors uppercase tracking-widest"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;