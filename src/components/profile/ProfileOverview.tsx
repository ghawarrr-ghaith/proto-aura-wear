import React from 'react';
import { User, MapPin, Heart, Package, ChevronRight } from 'lucide-react';
import { UserProfile, Product, Order } from '../../types';
import { Card, Button, Badge } from '../ui';

interface ProfileOverviewProps {
    user: UserProfile;
    wishlistItems: Product[];
    recentOrder?: Order;
    onViewWishlist: () => void;
    onViewAllOrders: () => void;
}

const ProfileOverview: React.FC<ProfileOverviewProps> = ({
    user,
    wishlistItems,
    recentOrder,
    onViewWishlist,
    onViewAllOrders,
}) => {
    const getStatusVariant = (status: Order['status']): 'success' | 'info' | 'warning' | 'default' => {
        switch (status) {
            case 'Delivered': return 'success';
            case 'Shipped':
            case 'Processing': return 'info';
            case 'Cancelled': return 'warning';
            default: return 'default';
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <h3 className="text-xl font-light text-gray-900 tracking-wide uppercase mb-6">Overview</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gray-50 border-none">
                    <div className="flex items-center space-x-3 mb-4">
                        <User className="h-5 w-5 text-gray-400" />
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Profile</h4>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                        <p>{user.name}</p>
                        <p>{user.email}</p>
                        <p>{user.phone}</p>
                    </div>
                </Card>

                <Card className="bg-gray-50 border-none">
                    <div className="flex items-center space-x-3 mb-4">
                        <MapPin className="h-5 w-5 text-gray-400" />
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Default Address</h4>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                        <p>{user.address.street}</p>
                        <p>{user.address.city}, {user.address.state} {user.address.zip}</p>
                        <p>{user.address.country}</p>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="mt-4 !p-0"
                    >
                        Manage Addresses
                    </Button>
                </Card>

                <Card className="bg-gray-50 border-none">
                    <div className="flex items-center space-x-3 mb-4">
                        <Heart className="h-5 w-5 text-gray-400" />
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Wishlist</h4>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                        <p>{wishlistItems.length} Items Saved</p>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="!p-0"
                        onClick={onViewWishlist}
                    >
                        View Wishlist
                    </Button>
                </Card>

                <Card className="bg-gray-50 border-none md:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center space-x-3">
                            <Package className="h-5 w-5 text-gray-400" />
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Recent Order</h4>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="!p-0 !no-underline"
                            onClick={onViewAllOrders}
                        >
                            View All <ChevronRight className="h-3 w-3 ml-1" />
                        </Button>
                    </div>
                    {recentOrder && (
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <div className="flex items-center space-x-4">
                                <img src={recentOrder.items[0].image} alt="" className="h-12 w-12 object-cover bg-gray-200" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{recentOrder.id}</p>
                                    <p className="text-xs text-gray-500">{recentOrder.date}</p>
                                </div>
                            </div>
                            <Badge variant={getStatusVariant(recentOrder.status)}>
                                {recentOrder.status}
                            </Badge>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default ProfileOverview;
