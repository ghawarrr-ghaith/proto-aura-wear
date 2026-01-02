import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import ProfilePage from './pages/ProfilePage';
import { ShopProvider, useShop } from './context/ShopContext';
import { Product } from './types';
import { PRODUCTS } from './mocks/products';

const AppContent: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    wishlistItems,
    addToCart,
    toggleWishlist
  } = useShop();

  const navigate = useNavigate();

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => navigate('/profile')}
        onHomeClick={() => navigate('/')}
      />

      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={<Home onProductClick={handleProductClick} />}
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetailsWrapper
                onBack={() => navigate('/')}
                onProductClick={handleProductClick}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <ProfilePage
                wishlistItems={wishlistItems}
                onAddToCart={addToCart}
                onRemoveFromWishlist={toggleWishlist}
              />
            }
          />
        </Routes>
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

// Wrapper component to get the product ID from URL params
const ProductDetailsWrapper: React.FC<{ onBack: () => void; onProductClick: (product: Product) => void }> = ({ onBack, onProductClick }) => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === Number(id));

  if (!product) {
    return <div className="max-w-7xl mx-auto px-4 py-16 text-center">Product not found</div>;
  }

  return <ProductDetails product={product} onBack={onBack} onProductClick={onProductClick} />;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </BrowserRouter>
  );
};

export default App;