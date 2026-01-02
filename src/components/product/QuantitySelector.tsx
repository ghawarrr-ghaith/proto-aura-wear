import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    disabled?: boolean;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
    quantity,
    onIncrease,
    onDecrease,
    disabled = false
}) => {
    return (
        <div className="flex items-center border border-gray-200 rounded-sm h-12 w-32">
            <button
                onClick={onDecrease}
                disabled={disabled}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black disabled:opacity-30"
            >
                <Minus className="h-3 w-3" />
            </button>
            <span className="flex-1 text-center text-sm font-medium text-gray-900">{quantity}</span>
            <button
                onClick={onIncrease}
                disabled={disabled}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black disabled:opacity-30"
            >
                <Plus className="h-3 w-3" />
            </button>
        </div>
    );
};

export default QuantitySelector;
