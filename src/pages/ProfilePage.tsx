import React, { useState } from 'react';
import { Product } from '../types';
import { MOCK_USER, MOCK_ORDERS } from '../mocks/profileData';
import ProfileSidebar from '../components/profile/ProfileSidebar';
import ProfileOverview from '../components/profile/ProfileOverview';
import OrdersList from '../components/profile/OrdersList';
import WishlistView from '../components/profile/WishlistView';
import ProfileSettings from '../components/profile/ProfileSettings';

type Tab = 'overview' | 'orders' | 'wishlist' | 'settings';

interface ProfilePageProps {
  wishlistItems: Product[];
  onAddToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
  onRemoveFromWishlist: (product: Product) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ wishlistItems, onAddToCart, onRemoveFromWishlist }) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return <OrdersList orders={MOCK_ORDERS} />;
      case 'wishlist':
        return (
          <WishlistView
            wishlistItems={wishlistItems}
            onAddToCart={onAddToCart}
            onRemoveFromWishlist={onRemoveFromWishlist}
          />
        );
      case 'settings':
        return <ProfileSettings user={MOCK_USER} />;
      case 'overview':
      default:
        return (
          <ProfileOverview
            user={MOCK_USER}
            wishlistItems={wishlistItems}
            recentOrder={MOCK_ORDERS[0]}
            onViewWishlist={() => setActiveTab('wishlist')}
            onViewAllOrders={() => setActiveTab('orders')}
          />
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-12">
        <ProfileSidebar
          user={MOCK_USER}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="flex-1 min-h-[500px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;