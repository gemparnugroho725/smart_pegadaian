import React, { useState } from 'react';
import { Wallet, ChevronDown, CheckCircle } from 'lucide-react';

const WalletConnect = () => {
    const [connected, setConnected] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    // Mock Wallet Data
    const address = '0x71C...9A23';
    const balance = '2.45 ETH';
    const tokens = [
        { name: 'IDRT', val: '25,000,000' },
        { name: 'PAWN', val: '1,200', symbol: 'GovGold' }
    ];

    const handleConnect = () => {
        // Simulate connection delat
        setTimeout(() => setConnected(true), 500);
    };

    return (
        <div style={{ position: 'relative' }}>
            {!connected ? (
                <button
                    onClick={handleConnect}
                    className="btn-primary"
                    style={{
                        padding: '0.5rem 1.25rem',
                        fontSize: '0.875rem',
                        background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)', // Cyan/Blue for wallet
                        color: 'white'
                    }}
                >
                    <Wallet size={16} style={{ marginRight: '8px' }} />
                    Connect Wallet
                </button>
            ) : (
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.5rem 1rem',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '99px',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <div style={{
                            width: '24px', height: '24px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #FFD700 0%, #F59E0B 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <span style={{ fontSize: '10px', color: 'black', fontWeight: 'bold' }}>🦄</span>
                        </div>
                        <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                            <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600 }}>{address}</span>
                            <span style={{ display: 'block', fontSize: '0.70rem', color: '#94A3B8' }}>{balance}</span>
                        </div>
                        <ChevronDown size={14} color="#94A3B8" />
                    </button>

                    {showMenu && (
                        <div style={{
                            position: 'absolute',
                            top: '120%',
                            right: 0,
                            width: '240px',
                            background: '#1E293B',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            padding: '1rem',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                            zIndex: 50
                        }}>
                            <p style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Assets</p>
                            {tokens.map((t, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                    <span style={{ color: 'white' }}>{t.name}</span>
                                    <span style={{ color: '#06B6D4', fontWeight: 600 }}>{t.val}</span>
                                </div>
                            ))}
                            <div style={{ margin: '0.5rem 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}></div>
                            <button
                                onClick={() => setConnected(false)}
                                style={{ width: '100%', textAlign: 'center', fontSize: '0.875rem', color: '#EF4444', padding: '0.25rem' }}
                            >
                                Disconnect
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default WalletConnect;
