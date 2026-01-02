import React from 'react';
import { Truck, ShieldCheck, RefreshCw } from 'lucide-react';

type ProductTab = 'details' | 'shipping' | 'returns';

interface ProductInfoTabsProps {
    activeTab: ProductTab;
    onTabChange: (tab: ProductTab) => void;
}

const ProductInfoTabs: React.FC<ProductInfoTabsProps> = ({ activeTab, onTabChange }) => {
    const tabs: ProductTab[] = ['details', 'shipping', 'returns'];

    return (
        <div className="mt-auto pt-8">
            <div className="flex border-b border-gray-100 mb-6">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => onTabChange(tab)}
                        className={`pb-3 mr-8 text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === tab ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="min-h-[100px] text-sm text-gray-500 leading-relaxed font-light">
                {activeTab === 'details' && (
                    <div className="space-y-2">
                        <p>Content: 100% Organic Cotton.</p>
                        <p>Care: Machine wash cold, tumble dry low.</p>
                        <p>Fit: True to size. Model is 6'1" wearing size L.</p>
                    </div>
                )}
                {activeTab === 'shipping' && (
                    <div className="flex items-start space-x-3">
                        <Truck className="h-5 w-5 text-gray-400 mt-0.5" />
                        <div>
                            <p className="font-medium text-gray-900 mb-1">Free Standard Shipping</p>
                            <p>On all orders over $200. Estimated delivery within 3-5 business days.</p>
                        </div>
                    </div>
                )}
                {activeTab === 'returns' && (
                    <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                            <ShieldCheck className="h-5 w-5 text-gray-400 mt-0.5" />
                            <p>30-day return policy for unworn items with tags attached.</p>
                        </div>
                        <div className="flex items-start space-x-3">
                            <RefreshCw className="h-5 w-5 text-gray-400 mt-0.5" />
                            <p>Free exchanges for size or color issues.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductInfoTabs;
