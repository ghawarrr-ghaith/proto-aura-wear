import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-2">
            {label && (
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    {label}
                </label>
            )}
            <input
                className={`w-full border-b border-gray-200 py-2 text-gray-900 focus:outline-none focus:border-black transition-colors bg-transparent ${className}`}
                {...props}
            />
            {error && (
                <p className="text-xs text-red-600">{error}</p>
            )}
        </div>
    );
};

export default Input;
