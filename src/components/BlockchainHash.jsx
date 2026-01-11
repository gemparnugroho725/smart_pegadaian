import React from 'react';
import { Copy, ExternalLink } from 'lucide-react';

const BlockchainHash = ({ hash, label = "Hash" }) => {
    if (!hash) return null;

    const truncated = `${hash.substring(0, 6)}...${hash.substring(hash.length - 4)}`;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(hash);
        // In a real app, toast notification here
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>{label}</span>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'monospace',
                background: '#f5f5f5',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                width: 'fit-content',
                border: '1px solid #e0e0e0'
            }}>
                <span style={{ color: '#004D40' }}>{truncated}</span>
                <button onClick={copyToClipboard} title="Copy Hash" style={{ opacity: 0.6, cursor: 'pointer', display: 'flex' }}>
                    <Copy size={14} />
                </button>
                <button title="View on Explorer" style={{ opacity: 0.6, cursor: 'pointer', display: 'flex' }}>
                    <ExternalLink size={14} />
                </button>
            </div>
        </div>
    );
};

export default BlockchainHash;
