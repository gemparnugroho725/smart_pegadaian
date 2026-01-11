import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const variantClasses = {
        primary: 'bg-[#1fa463] text-white hover:bg-[#17894f]',
        secondary: 'bg-[#e6f7ee] text-[#1fa463] hover:bg-[#d4f0e3]',
        outline: 'border border-[#1fa463] text-[#1fa463] hover:bg-[#f6fff9] hover:text-[#17894f]'
    };

    return (
        <button
            className={`btn ${variantClasses[variant] || ''} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
