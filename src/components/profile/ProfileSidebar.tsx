import React from 'react';
import { User, Package, Heart, Settings, LogOut } from 'lucide-react';
import { UserProfile } from '../../types';

type Tab = 'overview' | 'orders' | 'wishlist' | 'settings';

interface ProfileSidebarProps {
    user: UserProfile;
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({ user, activeTab, onTabChange }) => {
    const tabs = [
        { id: 'overview' as Tab, icon: User, label: 'Overview' },
        { id: 'orders' as Tab, icon: Package, label: 'Orders' },
        { id: 'wishlist' as Tab, icon: Heart, label: 'Wishlist' },
        { id: 'settings' as Tab, icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
                <div className="flex items-center space-x-4 mb-10">
                    <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                        <User className="h-6 w-6" />
                    </div>
                    <div>
                        <h2 className="text-base font-medium text-gray-900">Hello, {user.name.split(' ')[0]}</h2>
                        <p className="text-xs text-gray-500">Member since {user.memberSince.split(' ')[1]}</p>
                    </div>
                </div>

                <nav className="space-y-1">
                    {tabs.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${activeTab === item.id
                                    ? 'bg-black text-white'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                                }`}
                        >
                            <item.icon className="h-4 w-4" />
                            <span>{item.label}</span>
                        </button>
                    ))}
                    <button className="w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-8 border-t border-gray-100">
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                    </button>
                </nav>
            </div>
        </aside>
    );
};

export default ProfileSidebar;
