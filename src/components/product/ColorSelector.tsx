import React from 'react';
import { ProductColor } from '../../types';

interface ColorSelectorProps {
    colors: ProductColor[];
    selectedColor: ProductColor | null;
    onSelect: (color: ProductColor) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selectedColor, onSelect }) => {
    if (!colors || colors.length === 0) return null;

    return (
        <div>
            <span className="text-xs font-bold text-gray-900 uppercase tracking-widest block mb-4">
                Color: <span className="font-normal text-gray-600 ml-1">{selectedColor?.name}</span>
            </span>
            <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                    <button
                        key={color.name}
                        onClick={() => onSelect(color)}
                        className={`group relative w-10 h-10 rounded-sm border flex items-center justify-center transition-all duration-200 
              ${selectedColor?.name === color.name
                                ? 'border-black shadow-sm ring-1 ring-black ring-offset-2'
                                : 'border-gray-200 hover:border-gray-400'}`}
                        title={color.name}
                    >
                        <span className="w-full h-full rounded-sm" style={{ backgroundColor: color.hex }}></span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ColorSelector;
