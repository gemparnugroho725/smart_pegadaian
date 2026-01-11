import React from 'react';

const Card = ({ children, title, className = '', noPadding = false }) => {
    return (
        <div className={`glass-panel ${className}`} style={{ padding: noPadding ? '0' : 'var(--spacing-lg)' }}>
            {title && (
                <div style={{
                    marginBottom: noPadding ? '0' : '1rem',
                    padding: noPadding ? '1rem' : '0 0 0.5rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-text-main)' }}>{title}</h3>
                </div>
            )}
            {children}
        </div>
    );
};

export default Card;
