import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'success' | 'info' | 'warning' | 'default';
    className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className = '' }) => {
    const variantStyles = {
        success: 'bg-green-50 text-green-700',
        info: 'bg-blue-50 text-blue-700',
        warning: 'bg-yellow-50 text-yellow-700',
        default: 'bg-gray-50 text-gray-700',
    };

    return (
        <span
            className={`inline-block px-2 py-1 text-xs font-medium uppercase tracking-wider ${variantStyles[variant]} ${className}`}
        >
            {children}
        </span>
    );
};

export default Badge;
