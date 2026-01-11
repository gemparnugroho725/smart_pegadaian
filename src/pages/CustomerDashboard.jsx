import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import PriceChart from '../components/PriceChart';
import CreatePawnModal from '../components/CreatePawnModal';
import { CreditCard, Calendar, TrendingUp, ShieldCheck, Layers, ArrowUpRight, ArrowRight, Wallet, Plus } from 'lucide-react';
import { useWeb3 } from '../contexts/Web3Context';
import { useSmartContract } from '../hooks/useSmartContract';
import { formatIDR, formatETH, ethToIDR, getGoldPriceIDR } from '../utils/currency';

const CustomerDashboard = () => {
    const { account, balance, isConnected } = useWeb3();
    const { getUserContracts, getContractDetails, contractAddress } = useSmartContract();
    const [portfolioValue, setPortfolioValue] = useState(0);
    const [userContracts, setUserContracts] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    
    // Calculate portfolio value from ETH balance
    useEffect(() => {
        if (balance) {
            const valueIDR = ethToIDR(balance);
            setPortfolioValue(valueIDR);
        }
    }, [balance]);

    // Load user contracts
    useEffect(() => {
        const loadContracts = async () => {
            if (account && isConnected && contractAddress) {
                try {
                    const contractIds = await getUserContracts(account);
                    const contractDetails = await Promise.all(
                        contractIds.map(id => getContractDetails(id))
                    );
                    setUserContracts(contractDetails.filter(c => c !== null));
                } catch (error) {
                    console.error('Error loading contracts:', error);
                }
            }
        };
        loadContracts();
    }, [account, isConnected, contractAddress, getUserContracts, getContractDetails]);

    // Mock Data (can be replaced with smart contract data)
    const portfolio = {
        totalGold: 150, // grams
        lockedGold: 50,
        freeGold: 100,
        fiatValue: portfolioValue
    };

    const activeContract = {
        id: account ? `${account.slice(0, 6)}...${account.slice(-4)}` : '0x32...a9',
        loanAmount: 5000000,
        collateral: 5, // grams
        healthFactor: 1.65,
        status: 'Healthy'
    };

    return (
        <Layout role="customer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Wallet Connection Status */}
                {!isConnected && (
                    <div style={{ background: '#FFF4E5', border: '1px solid #F59E0B', borderRadius: '8px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Wallet size={24} color="#F59E0B" />
                        <div>
                            <p style={{ fontWeight: 600, color: '#B06000' }}>Wallet Not Connected</p>
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Connect your wallet to see real-time balance and transactions</p>
                        </div>
                    </div>
                )}

                {/* Customer Wallet Address */}
                {isConnected && account && (
                    <div style={{ background: 'linear-gradient(135deg, #E6F4EA 0%, #F0F9FF 100%)', border: '2px solid #009A44', borderRadius: '12px', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', background: '#009A44', color: 'white' }}>
                            <Wallet size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 600, color: '#1a1a1a', marginBottom: '0.25rem' }}>Customer Wallet Address</p>
                            <p style={{ fontSize: '0.95rem', color: '#4a5568', fontFamily: 'monospace', fontWeight: 500, letterSpacing: '0.5px' }}>{account}</p>
                        </div>
                        <button 
                            onClick={() => {
                                navigator.clipboard.writeText(account);
                                alert('Wallet address copied to clipboard!');
                            }}
                            style={{ 
                                padding: '0.5rem 1rem', 
                                background: '#009A44', 
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '6px', 
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => e.target.style.background = '#007a36'}
                            onMouseOut={(e) => e.target.style.background = '#009A44'}
                        >
                            Copy
                        </button>
                    </div>
                )}

                {/* Diagram Harga Emas */}
                <PriceChart />

                {/* 1. Protocol Stats / Hero */}
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1.5rem' }}>Dashboard Overview</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                        {/* Net Worth Card */}
                        <div className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', opacity: 0.1 }}>
                                <Layers size={64} />
                            </div>
                            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Net Portfolio Value</p>
                            <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: '0.5rem 0 0.5rem 0' }}>{formatIDR(portfolio.fiatValue)}</h2>
                            {isConnected && (
                                <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>{formatETH(balance)}</p>
                            )}
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <div style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', background: 'var(--color-green-light)', color: 'var(--color-success)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <TrendingUp size={12} /> {isConnected ? 'Live' : 'Demo Mode'}
                                </div>
                            </div>
                        </div>

                        {/* Gold Holdings */}
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Digital Gold Assets</p>
                            <div style={{ margin: '1rem 0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '1.5rem', fontWeight: 600 }}>{portfolio.totalGold}g</span>
                                    <span style={{ color: 'var(--color-gold-primary)' }}>100%</span>
                                </div>
                                {/* Progress Bar */}
                                <div style={{ width: '100%', height: '8px', background: 'var(--color-green-light)', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
                                    <div style={{ width: '66%', background: 'var(--color-gold-primary)' }} title="Free: 100g"></div>
                                    <div style={{ width: '33%', background: '#e0e0e0' }} title="Locked: 50g"></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '0.5rem', color: '#94A3B8' }}>
                                    <span>Available: {portfolio.freeGold}g</span>
                                    <span>Locked: {portfolio.lockedGold}g</span>
                                </div>
                            </div>
                        </div>

                        {/* Active Contract */}
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Active Contract</p>
                                <span style={{ padding: '0.25rem 0.75rem', borderRadius: '99px', background: 'var(--color-green-light)', color: 'var(--color-success)', fontSize: '0.75rem', fontWeight: 600 }}>Healthy</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.875rem', color: '#94A3B8' }}>Loan Amount</span>
                                    <span style={{ fontWeight: 600 }}>{formatIDR(activeContract.loanAmount)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.875rem', color: '#94A3B8' }}>Collateral</span>
                                    <span style={{ fontWeight: 600 }}>{activeContract.collateral}g Gold</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.875rem', color: '#94A3B8' }}>Health Factor</span>
                                    <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>{activeContract.healthFactor}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Smart Contracts Section */}
                <Card title={`Smart Contracts ${contractAddress ? `(${userContracts.length})` : '(Not Deployed)'}`}>
                    {!contractAddress && (
                        <div style={{ padding: '2rem', textAlign: 'center', background: '#FFF4E5', borderRadius: '8px' }}>
                            <p style={{ color: '#B06000', fontWeight: 600, marginBottom: '0.5rem' }}>Smart Contract Not Deployed</p>
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Run: npx hardhat run scripts/deploy.js --network ganache</p>
                        </div>
                    )}
                    {contractAddress && userContracts.length === 0 && (
                        <div style={{ padding: '2rem', textAlign: 'center' }}>
                            <p style={{ color: '#6B6B6B' }}>No active contracts. Create your first pawn contract!</p>
                        </div>
                    )}
                    {contractAddress && userContracts.length > 0 && (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #E8E8E8', textAlign: 'left', color: '#6B6B6B' }}>
                                        <th style={{ padding: '1rem' }}>Contract ID</th>
                                        <th style={{ padding: '1rem' }}>Collateral</th>
                                        <th style={{ padding: '1rem' }}>Loan (ETH)</th>
                                        <th style={{ padding: '1rem' }}>Tenor</th>
                                        <th style={{ padding: '1rem' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userContracts.map((contract) => (
                                        <tr key={contract.id} style={{ borderBottom: '1px solid #F7F7F7' }}>
                                            <td style={{ padding: '1rem', fontFamily: 'monospace' }}>#{contract.id}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#D4AF37' }}></div>
                                                    {contract.goldWeight}g ({contract.goldPurity}K)
                                                </div>
                                            </td>
                                            <td style={{ padding: '1rem' }}>{formatETH(contract.loanAmount)}</td>
                                            <td style={{ padding: '1rem' }}>{contract.tenor} months</td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{ 
                                                    padding: '0.25rem 0.75rem', 
                                                    borderRadius: '99px', 
                                                    background: contract.isPaid ? '#F7F7F7' : '#E6F4EA', 
                                                    color: contract.isPaid ? '#6B6B6B' : '#009A44', 
                                                    fontSize: '0.75rem',
                                                    fontWeight: 600
                                                }}>
                                                    {contract.isPaid ? 'Paid' : contract.isActive ? 'Active' : 'Closed'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>

                {/* Quick Actions */}
                <Card title="Quick Actions">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Create Pawn</span>
                        </button>

                        <button className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', color: 'var(--color-cyan-primary)' }}>
                                <ArrowUpRight size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Redeem</span>
                        </button>

                        <button className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'var(--color-bg-card)', color: 'var(--color-gold-primary)' }}>
                                <CreditCard size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Repay</span>
                        </button>

                        <button className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'var(--color-bg-card)', color: 'var(--color-gold-primary)' }}>
                                <Calendar size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Extend</span>
                        </button>
                    </div>
                </Card>

                {/* Create Pawn Modal */}
                <CreatePawnModal 
                    isOpen={showCreateModal} 
                    onClose={() => setShowCreateModal(false)}
                    onSuccess={(result) => {
                        // Reload contracts after creation
                        getUserContracts(account).then(contractIds => {
                            Promise.all(contractIds.map(id => getContractDetails(id))).then(details => {
                                setUserContracts(details.filter(c => c !== null));
                            });
                        });
                    }}
                />
            </div>
        </Layout>
    );
};

export default CustomerDashboard;
