import React from 'react';

interface SizeSelectorProps {
    sizes: string[];
    selectedSize: string | null;
    onSelect: (size: string) => void;
    disabled?: boolean;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({ sizes, selectedSize, onSelect, disabled = false }) => {
    if (!sizes || sizes.length === 0) return null;

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-900 uppercase tracking-widest">
                    Size: <span className="font-normal text-gray-600 ml-1">{selectedSize}</span>
                </span>
                <button className="text-xs text-gray-400 underline decoration-gray-300 underline-offset-4 hover:text-black">
                    Size Guide
                </button>
            </div>
            <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                    <button
                        key={size}
                        disabled={disabled}
                        onClick={() => onSelect(size)}
                        className={`min-w-[3rem] h-10 px-3 flex items-center justify-center text-xs font-medium border rounded-sm transition-all duration-200
              ${disabled ? 'opacity-40 cursor-not-allowed bg-gray-50 text-gray-300' :
                                selectedSize === size
                                    ? 'border-black bg-black text-white shadow-sm'
                                    : 'border-gray-200 bg-white text-gray-900 hover:border-black'
                            }`}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SizeSelector;
