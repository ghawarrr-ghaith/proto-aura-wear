import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
    return (
        <div
            className={`border border-gray-100 bg-white p-6 ${hover ? 'transition-all hover:shadow-sm' : ''} ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;
