import React from 'react';

const StatusBadge = ({ status }) => {
    const getStyles = () => {
        switch (status.toLowerCase()) {
            case 'active':
                return { bg: '#E6F4EA', color: '#1E4620', label: 'Active' };
            case 'extended':
                return { bg: '#E8F0FE', color: '#174EA6', label: 'Extended' };
            case 'paid':
                return { bg: '#F1F3F4', color: '#5F6368', label: 'Paid / Lunas' };
            case 'default':
                return { bg: '#FCE8E6', color: '#C5221F', label: 'Auctioned / Default' };
            case 'draft':
                return { bg: '#FEF7E0', color: '#B06000', label: 'Draft' };
            default:
                return { bg: '#F1F3F4', color: '#3C4043', label: status };
        }
    };

    const { bg, color, label } = getStyles();

    return (
        <span style={{
            backgroundColor: bg,
            color: color,
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        }}>
            {label}
        </span>
    );
};

export default StatusBadge;
