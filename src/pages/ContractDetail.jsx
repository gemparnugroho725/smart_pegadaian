import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import BlockchainHash from '../components/BlockchainHash';
import { Shield, FileText, Lock } from 'lucide-react';

const ContractDetail = () => {
    const { id } = useParams();

    // Mock Data
    const contract = {
        id: id || 'P-2026-001',
        status: 'Active',
        network: 'Private-Gov-Net',
        blockHeight: 892912,
        encryptedIdentity: 'Encrypted (0x4a...9f)',
        terms: {
            loanAmount: 5000000,
            goldValue: 7500000,
            tenor: 4,
            ujrahRate: '0.8%',
            collateral: 'Gold 5g 24K'
        },
        logs: [
            { block: '892912', timestamp: '2026-01-08 10:05:01', event: 'ContractActivated', hash: '0x7ae4c5b3d29f8a1e6c3b5d2e0a8f9c7b4a1d2e3f' },
            { block: '892911', timestamp: '2026-01-08 10:04:45', event: 'CollateralDeposited', hash: '0x3b2c1d4f5e6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c' },
            { block: '892910', timestamp: '2026-01-08 10:00:12', event: 'ContractDrafted', hash: '0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t' },
        ]
    };

    return (
        <Layout>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Shield size={28} color="var(--color-gold-primary)" />
                            Smart Contract Explorer
                        </h1>
                        <p style={{ color: '#666' }}>Network: <span style={{ fontFamily: 'monospace', color: 'var(--color-green-primary)' }}>{contract.network}</span></p>
                    </div>
                    <StatusBadge status={contract.status} />
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', flexDirection: 'column' }}>

                    {/* Contract Header */}
                    <Card>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Contract ID</p>
                                <p style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '1.125rem' }}>{contract.id}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Identity (Encrypted)</p>
                                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666' }}>
                                    <Lock size={14} /> {contract.encryptedIdentity}
                                </p>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Current Block</p>
                                <p style={{ fontWeight: 600 }}>#{contract.blockHeight}</p>
                            </div>
                        </div>
                    </Card>

                    {/* Terms Viewer (JSON Style) */}
                    <Card title="Fixed Terms & Conditions">
                        <div style={{ background: 'var(--color-bg-card)', padding: '1rem', borderRadius: '6px', border: '1px solid #e0e0e0' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {Object.entries(contract.terms).map(([key, value]) => (
                                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #eee' }}>
                                        <span style={{ fontSize: '0.875rem', color: '#666', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Immutable Ledger */}
                    <Card title="Immutable Transaction Log">
                        <div>
                            {contract.logs.map((log, index) => (
                                <div key={index} style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    padding: '1rem 0',
                                    borderBottom: index !== contract.logs.length - 1 ? '1px solid #eee' : 'none',
                                    alignItems: 'flex-start'
                                }}>
                                    <div style={{ minWidth: '80px', fontSize: '0.875rem', color: '#999', fontFamily: 'monospace' }}>
                                        #{log.block}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontWeight: 600, color: 'var(--color-green-primary)' }}>{log.event}</span>
                                            <span style={{ fontSize: '0.75rem', color: '#666' }}>{log.timestamp}</span>
                                        </div>
                                        <BlockchainHash hash={log.hash} label="" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                </div>
            </div>
        </Layout>
    );
};

export default ContractDetail;
