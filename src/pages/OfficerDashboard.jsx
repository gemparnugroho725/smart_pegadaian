import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import CreatePawnModal from '../components/CreatePawnModal';
import NotificationPanel from '../components/NotificationPanel';
import { Calculator, Send, FileJson, Plus, Wallet } from 'lucide-react';
import { useWeb3 } from '../contexts/Web3Context';
import { useSmartContract } from '../hooks/useSmartContract';

const OfficerDashboard = () => {
    const { isConnected } = useWeb3();
    const { getUserContracts, getContractDetails, contractAddress } = useSmartContract();
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [allContracts, setAllContracts] = useState([]);
    
    const [formData, setFormData] = useState({
        weight: '',
        purity: 24,
        marketPrice: 1150000,
        tenor: 4
    });

    const [calculation, setCalculation] = useState(null);
    const [contractPreview, setContractPreview] = useState(null);

    const calculateLoan = () => {
        const goldValue = formData.weight * formData.marketPrice * (formData.purity / 24);
        const maxLoan = goldValue * 0.85; // 85% LTV
        const ujrah = Math.ceil(goldValue * 0.008); // 0.8% estimated

        const res = { goldValue, maxLoan, ujrah };
        setCalculation(res);

        // Generate JSON Preview
        setContractPreview(JSON.stringify({
            contract_type: "rahn_gold",
            asset: {
                weight_grams: Number(formData.weight),
                purity_karat: Number(formData.purity),
                assessed_value: res.goldValue
            },
            terms: {
                loan_principal: res.maxLoan,
                ujrah_period: "15_days",
                ujrah_amount: res.ujrah,
                max_tenor_months: Number(formData.tenor)
            },
            compliance: {
                syariah_standard: "DSN-MUI-25/2002",
                interest_rate: 0
            }
        }, null, 2));
    };

    const formatIDR = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

    return (
        <Layout role="officer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Header with Notification */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 600 }}>Officer Dashboard</h1>
                    <NotificationPanel />
                </div>

                {/* Wallet Connection Warning */}
                {!isConnected && (
                    <div style={{ background: '#FFF4E5', border: '1px solid #F59E0B', borderRadius: '8px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Wallet size={24} color="#F59E0B" />
                        <div>
                            <p style={{ fontWeight: 600, color: '#B06000' }}>Wallet Not Connected</p>
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Connect your wallet to create smart contracts for customers</p>
                        </div>
                    </div>
                )}

                {/* Quick Action - Create Contract for Customer */}
                <Card title="Quick Actions">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <button
                            onClick={() => setShowCreateModal(true)}
                            disabled={!isConnected}
                            className="glass-panel"
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '0.75rem',
                                transition: 'all 0.2s',
                                border: isConnected ? '2px solid #009A44' : '1px solid #E8E8E8',
                                cursor: isConnected ? 'pointer' : 'not-allowed',
                                opacity: isConnected ? 1 : 0.5
                            }}
                        >
                            <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(0, 154, 68, 0.1)', color: '#009A44' }}>
                                <Plus size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Create Contract for Customer</span>
                            <span style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>Issue pawn contract on blockchain</span>
                        </button>

                        <button
                            className="glass-panel"
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '0.75rem',
                                transition: 'all 0.2s',
                                border: '1px solid #E8E8E8',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', color: '#06B6D4' }}>
                                <FileJson size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>View All Contracts</span>
                            <span style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>Browse customer contracts</span>
                        </button>
                    </div>
                </Card>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* Left Column: Assessment Form */}
                <div>
                    <Card title="Taksiran Emas (Gold Assessment)">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Berat Emas (Gram)</label>
                                <input
                                    type="number"
                                    placeholder="e.g. 5.0"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Karat</label>
                                    <select
                                        value={formData.purity}
                                        onChange={(e) => setFormData({ ...formData, purity: e.target.value })}
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                    >
                                        <option value={24}>24 Karat (99.9%)</option>
                                        <option value={22}>22 Karat (91.6%)</option>
                                        <option value={18}>18 Karat (75.0%)</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Tenor (Bulan)</label>
                                    <select
                                        value={formData.tenor}
                                        onChange={(e) => setFormData({ ...formData, tenor: e.target.value })}
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                    >
                                        <option value={4}>4 Bulan</option>
                                        <option value={12}>12 Bulan</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ background: '#f9f9f9', padding: '0.75rem', borderRadius: '4px', fontSize: '0.875rem' }}>
                                <p style={{ color: '#666' }}>Harga Pasar Saat Ini:</p>
                                <p style={{ fontWeight: 600 }}>{formatIDR(formData.marketPrice)} / gram</p>
                            </div>

                            <Button onClick={calculateLoan} style={{ gap: '0.5rem' }}>
                                <Calculator size={18} /> Hitung Taksiran
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Result & Contract Preview */}
                <div>
                    {calculation && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <Card title="Hasil Taksiran">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: '#666' }}>Nilai Taksiran</p>
                                        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-gold-primary)' }}>{formatIDR(calculation.goldValue)}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: '#666' }}>Maksimal Pinjaman</p>
                                        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-green-primary)' }}>{formatIDR(calculation.maxLoan)}</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', color: '#666' }}>Estimasi Ujrah</p>
                                        <p style={{ fontSize: '1rem', fontWeight: 600 }}>{formatIDR(calculation.ujrah)} <span style={{ fontSize: '0.75rem', fontWeight: 400 }}>/15 hari</span></p>
                                    </div>
                                </div>
                            </Card>

                            <Card title="Smart Contract Preview">
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: 0, right: 0, background: '#eee', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <FileJson size={12} /> JSON
                                    </div>
                                    <pre style={{
                                        background: '#1e1e1e',
                                        color: '#d4d4d4',
                                        padding: '1rem',
                                        borderRadius: '6px',
                                        fontSize: '0.75rem',
                                        overflow: 'auto',
                                        maxHeight: '300px'
                                    }}>
                                        {contractPreview}
                                    </pre>
                                </div>

                                <div style={{ marginTop: '1rem' }}>
                                    <Button 
                                        variant="primary" 
                                        style={{ width: '100%', gap: '0.5rem' }}
                                        onClick={() => setShowCreateModal(true)}
                                        disabled={!isConnected}
                                    >
                                        <Send size={18} /> Use Smart Contract (Blockchain)
                                    </Button>
                                    <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem', textAlign: 'center' }}>
                                        {isConnected ? 'Opens modal to create contract on blockchain' : 'Connect wallet first'}
                                    </p>
                                </div>
                            </Card>
                        </div>
                    )}

                    {!calculation && (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                            <p>Enter details to calculate assessment</p>
                        </div>
                    )}
                </div>

            </div>

            {/* Create Pawn Modal (Officer Mode) */}
            <CreatePawnModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                isOfficerMode={true}
                onSuccess={(result) => {
                    console.log('Contract created:', result);
                    setShowCreateModal(false);
                }}
            />
            </div>
        </Layout>
    );
};

export default OfficerDashboard;
