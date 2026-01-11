import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import BlockchainHash from '../components/BlockchainHash';
import { ShieldCheck, AlertTriangle, Activity, Database, Wallet, TrendingUp, FileText, Users } from 'lucide-react';
import { useWeb3 } from '../contexts/Web3Context';
import { useSmartContract } from '../hooks/useSmartContract';
import { formatIDR, formatETH } from '../utils/currency';

const RegulatorDashboard = () => {
    const { account, balance, isConnected } = useWeb3();
    const { getContractDetails, contractAddress, getAllContractEvents } = useSmartContract();
    const [allContracts, setAllContracts] = useState([]);
    const [filteredContracts, setFilteredContracts] = useState([]);
    const [uniqueUsers, setUniqueUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState('all');
    const [totalContracts, setTotalContracts] = useState(0);
    const [totalLiquidity, setTotalLiquidity] = useState(0);
    const [activeContracts, setActiveContracts] = useState(0);
    const [paidContracts, setPaidContracts] = useState(0);
    const [loading, setLoading] = useState(false);
    const [contractEvents, setContractEvents] = useState([]);
    const [eventsLoading, setEventsLoading] = useState(false);
    const [showTrackRecord, setShowTrackRecord] = useState(false);

    // Load all contracts from blockchain
    useEffect(() => {
        const loadAllContracts = async () => {
            if (contractAddress && isConnected) {
                setLoading(true);
                try {
                    const contracts = [];
                    let liquidity = 0;
                    let active = 0;
                    let paid = 0;
                    const usersSet = new Set();

                    // Try to load up to 100 contracts
                    for (let i = 1; i <= 100; i++) {
                        try {
                            const contract = await getContractDetails(i);
                            if (contract) {
                                contracts.push(contract);
                                liquidity += parseFloat(contract.loanAmount);
                                if (contract.isActive && !contract.isPaid) active++;
                                if (contract.isPaid) paid++;
                                usersSet.add(contract.borrower);
                            } else {
                                break; // No more contracts
                            }
                        } catch (error) {
                            break; // Contract doesn't exist
                        }
                    }

                    setAllContracts(contracts);
                    setFilteredContracts(contracts);
                    setUniqueUsers(Array.from(usersSet));
                    setTotalContracts(contracts.length);
                    setTotalLiquidity(liquidity);
                    setActiveContracts(active);
                    setPaidContracts(paid);
                } catch (error) {
                    console.error('Error loading contracts:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        loadAllContracts();
    }, [contractAddress, isConnected]);

    // Filter contracts by selected user
    useEffect(() => {
        if (selectedUser === 'all') {
            setFilteredContracts(allContracts);
        } else {
            setFilteredContracts(allContracts.filter(c => c.borrower === selectedUser));
        }
    }, [selectedUser, allContracts]);

    // Load contract events (track record)
    const loadTrackRecord = async () => {
        if (contractAddress && isConnected) {
            setEventsLoading(true);
            try {
                const events = await getAllContractEvents();
                setContractEvents(events);
                setShowTrackRecord(true);
            } catch (error) {
                console.error('Error loading track record:', error);
            } finally {
                setEventsLoading(false);
            }
        }
    };

    const getEventIcon = (type) => {
        switch(type) {
            case 'ContractCreated': return <FileText size={16} color="#009A44" />;
            case 'PaymentMade': return <TrendingUp size={16} color="#6366F1" />;
            case 'ContractRedeemed': return <ShieldCheck size={16} color="#10B981" />;
            case 'ContractExtended': return <Activity size={16} color="#F59E0B" />;
            default: return <Activity size={16} />;
        }
    };

    const getEventColor = (type) => {
        switch(type) {
            case 'ContractCreated': return '#E6F4EA';
            case 'PaymentMade': return '#E0E7FF';
            case 'ContractRedeemed': return '#D1FAE5';
            case 'ContractExtended': return '#FFF4E5';
            default: return '#F5F5F5';
        }
    };

    const formatTimestamp = (timestamp) => {
        const date = new Date(Number(timestamp) * 1000);
        return date.toLocaleString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const defaultRate = totalContracts > 0 ? ((totalContracts - activeContracts - paidContracts) / totalContracts * 100).toFixed(1) : 0;

    return (
        <Layout role="regulator">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Wallet Connection Warning */}
                {!isConnected && (
                    <div style={{ background: '#FFF4E5', border: '1px solid #F59E0B', borderRadius: '8px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Wallet size={24} color="#F59E0B" />
                        <div>
                            <p style={{ fontWeight: 600, color: '#B06000' }}>Wallet Not Connected</p>
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Connect your wallet to monitor blockchain contracts in real-time</p>
                        </div>
                    </div>
                )}

                {/* Regulator Wallet Address */}
                {isConnected && account && (
                    <div style={{ background: 'linear-gradient(135deg, #E0E7FF 0%, #F3E8FF 100%)', border: '2px solid #6366F1', borderRadius: '12px', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', background: '#6366F1', color: 'white' }}>
                            <ShieldCheck size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 600, color: '#1a1a1a', marginBottom: '0.25rem' }}>Regulator Wallet Address</p>
                            <p style={{ fontSize: '0.95rem', color: '#4a5568', fontFamily: 'monospace', fontWeight: 500, letterSpacing: '0.5px' }}>{account}</p>
                        </div>
                        <button 
                            onClick={() => {
                                navigator.clipboard.writeText(account);
                                alert('Wallet address copied to clipboard!');
                            }}
                            style={{ 
                                padding: '0.5rem 1rem', 
                                background: '#6366F1', 
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '6px', 
                                cursor: 'pointer',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => e.target.style.background = '#4F46E5'}
                            onMouseOut={(e) => e.target.style.background = '#6366F1'}
                        >
                            Copy
                        </button>
                    </div>
                )}

                {/* Aggregate Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                    <Card>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <FileText size={18} color="#666" />
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Total Contracts</p>
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 600 }}>{loading ? '...' : totalContracts}</h2>
                        <p style={{ fontSize: '0.75rem', color: isConnected ? 'var(--color-success)' : '#666' }}>
                            {isConnected ? `${activeContracts} active, ${paidContracts} paid` : 'Connect wallet to view'}
                        </p>
                    </Card>
                    <Card>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <TrendingUp size={18} color="#666" />
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Total Liquidity</p>
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 600 }}>
                            {loading ? '...' : totalContracts > 0 ? formatETH(totalLiquidity.toString()) : '0 ETH'}
                        </h2>
                        <p style={{ fontSize: '0.75rem', color: '#666' }}>
                            {totalContracts > 0 ? `Avg: ${formatETH((totalLiquidity / totalContracts).toString())}` : 'No contracts'}
                        </p>
                    </Card>
                    <Card>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <AlertTriangle size={18} color="#666" />
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Default Rate</p>
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 600, color: parseFloat(defaultRate) > 1.5 ? 'var(--color-warning)' : 'var(--color-success)' }}>
                            {defaultRate}%
                        </h2>
                        <p style={{ fontSize: '0.75rem', color: '#666' }}>
                            {parseFloat(defaultRate) <= 1.5 ? 'Below threshold (1.5%)' : 'Above threshold!'}
                        </p>
                    </Card>
                    <Card>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <ShieldCheck size={18} color="var(--color-green-primary)" />
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Syariah Compliance</p>
                        </div>
                        <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-green-primary)', fontWeight: 600 }}>
                            <ShieldCheck size={24} /> Verified
                        </div>
                        <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.25rem' }}>DSN-MUI-25/2002</p>
                    </Card>
                    <Card>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Activity size={18} color="#666" />
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>Blockchain Events</p>
                        </div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 600 }}>{contractEvents.length}</h2>
                        <button
                            onClick={loadTrackRecord}
                            disabled={!isConnected || eventsLoading}
                            style={{
                                marginTop: '0.5rem',
                                padding: '0.5rem 1rem',
                                background: isConnected ? '#6366F1' : '#ccc',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: isConnected ? 'pointer' : 'not-allowed',
                                fontSize: '0.75rem',
                                fontWeight: 600
                            }}
                        >
                            {eventsLoading ? 'Loading...' : 'View Track Record'}
                        </button>
                    </Card>
                </div>

                {/* Track Record Modal/Section */}
                {showTrackRecord && (
                    <Card title={`Smart Contract Track Record (${contractEvents.length} Events)`}>
                        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p style={{ fontSize: '0.875rem', color: '#666' }}>
                                All blockchain events from deployed smart contract
                            </p>
                            <button
                                onClick={() => setShowTrackRecord(false)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    background: '#F7F7F7',
                                    color: '#666',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: 600
                                }}
                            >
                                Close
                            </button>
                        </div>
                        
                        {contractEvents.length === 0 ? (
                            <div style={{ padding: '2rem', textAlign: 'center' }}>
                                <p style={{ color: '#666' }}>No events found. Create some contracts to see track record.</p>
                            </div>
                        ) : (
                            <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                                {contractEvents.map((event, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            padding: '1rem',
                                            marginBottom: '0.75rem',
                                            background: getEventColor(event.type),
                                            borderRadius: '8px',
                                            borderLeft: `4px solid ${event.type === 'ContractCreated' ? '#009A44' : event.type === 'PaymentMade' ? '#6366F1' : event.type === 'ContractRedeemed' ? '#10B981' : '#F59E0B'}`
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'start', gap: '1rem' }}>
                                            <div style={{ padding: '0.5rem', background: 'white', borderRadius: '6px' }}>
                                                {getEventIcon(event.type)}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                                                        {event.type === 'ContractCreated' && '📝 Contract Created'}
                                                        {event.type === 'PaymentMade' && '💰 Payment Made'}
                                                        {event.type === 'ContractRedeemed' && '✅ Gold Redeemed'}
                                                        {event.type === 'ContractExtended' && '⏰ Contract Extended'}
                                                    </span>
                                                    <span style={{ fontSize: '0.75rem', color: '#666' }}>
                                                        {formatTimestamp(event.timestamp)}
                                                    </span>
                                                </div>
                                                <div style={{ fontSize: '0.875rem', color: '#333', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                                        <span style={{ fontWeight: 600 }}>Contract ID:</span>
                                                        <span style={{ fontFamily: 'monospace' }}>#{event.contractId}</span>
                                                    </div>
                                                    
                                                    {event.type === 'ContractCreated' && (
                                                        <>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Borrower:</span>
                                                                <span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                                                    {event.borrower.slice(0, 10)}...{event.borrower.slice(-8)}
                                                                </span>
                                                            </div>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Collateral:</span>
                                                                <span>{event.goldWeight}g Gold</span>
                                                            </div>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Loan:</span>
                                                                <span>{formatETH(event.loanAmount)}</span>
                                                            </div>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Tenor:</span>
                                                                <span>{event.tenor} months</span>
                                                            </div>
                                                        </>
                                                    )}
                                                    
                                                    {event.type === 'PaymentMade' && (
                                                        <>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Payer:</span>
                                                                <span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                                                    {event.payer.slice(0, 10)}...{event.payer.slice(-8)}
                                                                </span>
                                                            </div>
                                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                                <span style={{ fontWeight: 600 }}>Amount:</span>
                                                                <span style={{ color: '#6366F1', fontWeight: 600 }}>{formatETH(event.amount)}</span>
                                                            </div>
                                                        </>
                                                    )}
                                                    
                                                    {event.type === 'ContractRedeemed' && (
                                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                                            <span style={{ fontWeight: 600 }}>Redeemer:</span>
                                                            <span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                                                                {event.borrower.slice(0, 10)}...{event.borrower.slice(-8)}
                                                            </span>
                                                        </div>
                                                    )}
                                                    
                                                    {event.type === 'ContractExtended' && (
                                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                                            <span style={{ fontWeight: 600 }}>Additional Time:</span>
                                                            <span>+{event.additionalMonths} months</span>
                                                        </div>
                                                    )}
                                                    
                                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                                                        <span style={{ fontWeight: 600 }}>Block:</span>
                                                        <span style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>#{event.blockNumber}</span>
                                                        <span style={{ fontWeight: 600, marginLeft: '1rem' }}>TX:</span>
                                                        <button
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(event.transactionHash);
                                                                alert('Transaction hash copied!');
                                                            }}
                                                            style={{
                                                                fontFamily: 'monospace',
                                                                fontSize: '0.75rem',
                                                                color: '#6366F1',
                                                                background: 'none',
                                                                border: 'none',
                                                                cursor: 'pointer',
                                                                textDecoration: 'underline',
                                                                padding: 0
                                                            }}
                                                        >
                                                            {event.transactionHash.slice(0, 10)}...{event.transactionHash.slice(-8)}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Main Feed - All Contracts */}
                    <Card title={`Blockchain Contracts Monitor ${contractAddress ? `(${totalContracts})` : '(Not Deployed)'}`}>
                        {/* Filter by User */}
                        {contractAddress && uniqueUsers.length > 0 && (
                            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#F8F9FA', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Users size={20} color="#6366F1" />
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>
                                        Filter by Customer:
                                    </label>
                                    <select
                                        value={selectedUser}
                                        onChange={(e) => setSelectedUser(e.target.value)}
                                        style={{
                                            flex: 1,
                                            padding: '0.75rem',
                                            borderRadius: '6px',
                                            border: '2px solid #6366F1',
                                            fontSize: '0.875rem',
                                            fontFamily: 'monospace',
                                            cursor: 'pointer',
                                            background: 'white'
                                        }}
                                    >
                                        <option value="all">All Customers ({totalContracts} contracts)</option>
                                        {uniqueUsers.map((user) => (
                                            <option key={user} value={user}>
                                                {user.slice(0, 8)}...{user.slice(-6)} ({allContracts.filter(c => c.borrower === user).length} contracts)
                                            </option>
                                        ))}
                                    </select>
                                    {selectedUser !== 'all' && (
                                        <button
                                            onClick={() => setSelectedUser('all')}
                                            style={{
                                                padding: '0.75rem 1.5rem',
                                                background: '#6366F1',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '6px',
                                                fontSize: '0.875rem',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseOver={(e) => e.target.style.background = '#4F46E5'}
                                            onMouseOut={(e) => e.target.style.background = '#6366F1'}
                                        >
                                            Clear Filter
                                        </button>
                                    )}
                                </div>
                                {selectedUser !== 'all' && (
                                    <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: '#E0E7FF', borderRadius: '6px', fontSize: '0.875rem' }}>
                                        <p style={{ color: '#4F46E5', fontWeight: 600 }}>
                                            Showing {filteredContracts.length} contract(s) for customer: {selectedUser}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {!contractAddress && (
                            <div style={{ padding: '2rem', textAlign: 'center', background: '#FFF4E5', borderRadius: '8px' }}>
                                <p style={{ color: '#B06000', fontWeight: 600, marginBottom: '0.5rem' }}>Smart Contract Not Deployed</p>
                                <p style={{ fontSize: '0.875rem', color: '#666' }}>Deploy contract to monitor blockchain transactions</p>
                            </div>
                        )}
                        {contractAddress && loading && (
                            <div style={{ padding: '2rem', textAlign: 'center' }}>
                                <p style={{ color: '#666' }}>Loading contracts from blockchain...</p>
                            </div>
                        )}
                        {contractAddress && !loading && allContracts.length === 0 && (
                            <div style={{ padding: '2rem', textAlign: 'center' }}>
                                <p style={{ color: '#666' }}>No contracts found on blockchain</p>
                            </div>
                        )}
                        {contractAddress && !loading && filteredContracts.length > 0 && (
                            <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                                    <thead style={{ position: 'sticky', top: 0, background: 'white', borderBottom: '2px solid #E8E8E8' }}>
                                        <tr style={{ textAlign: 'left', color: '#6B6B6B' }}>
                                            <th style={{ padding: '1rem' }}>ID</th>
                                            <th style={{ padding: '1rem' }}>Borrower</th>
                                            <th style={{ padding: '1rem' }}>Collateral</th>
                                            <th style={{ padding: '1rem' }}>Loan</th>
                                            <th style={{ padding: '1rem' }}>Ujrah</th>
                                            <th style={{ padding: '1rem' }}>Tenor</th>
                                            <th style={{ padding: '1rem' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredContracts.map((contract) => (
                                            <tr key={contract.id} style={{ borderBottom: '1px solid #F7F7F7', background: selectedUser !== 'all' && contract.borrower === selectedUser ? '#F0F9FF' : 'white' }}>
                                                <td style={{ padding: '1rem', fontFamily: 'monospace', fontWeight: 600 }}>#{contract.id}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                                        <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 600 }}>
                                                            {contract.borrower.slice(0, 6)}...{contract.borrower.slice(-4)}
                                                        </span>
                                                        <button
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(contract.borrower);
                                                                alert('Address copied!');
                                                            }}
                                                            style={{
                                                                fontSize: '0.65rem',
                                                                color: '#6366F1',
                                                                background: 'none',
                                                                border: 'none',
                                                                cursor: 'pointer',
                                                                textAlign: 'left',
                                                                padding: 0
                                                            }}
                                                        >
                                                            Copy Full Address
                                                        </button>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#D4AF37' }}></div>
                                                        {contract.goldWeight}g ({contract.goldPurity}K)
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>{formatETH(contract.loanAmount)}</td>
                                                <td style={{ padding: '1rem', color: '#F59E0B', fontWeight: 600 }}>{formatETH(contract.ujrahAmount)}</td>
                                                <td style={{ padding: '1rem' }}>{contract.tenor}mo</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{ 
                                                        padding: '0.25rem 0.75rem', 
                                                        borderRadius: '99px', 
                                                        background: contract.isPaid ? '#E0E7FF' : contract.isActive ? '#E6F4EA' : '#F7F7F7', 
                                                        color: contract.isPaid ? '#4F46E5' : contract.isActive ? '#009A44' : '#6B6B6B', 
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
                        {contractAddress && !loading && selectedUser !== 'all' && filteredContracts.length === 0 && (
                            <div style={{ padding: '2rem', textAlign: 'center' }}>
                                <p style={{ color: '#666' }}>No contracts found for this customer</p>
                            </div>
                        )}
                    </Card>

                    {/* Compliance Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Card title="System Integrity">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Database size={18} color="var(--color-green-primary)" />
                                    <span>Smart Contract</span>
                                </div>
                                <span style={{ color: contractAddress ? 'var(--color-success)' : '#999', fontWeight: 600 }}>
                                    {contractAddress ? 'Deployed' : 'Not Deployed'}
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Wallet size={18} color="var(--color-green-primary)" />
                                    <span>Wallet Status</span>
                                </div>
                                <span style={{ color: isConnected ? 'var(--color-success)' : '#999', fontWeight: 600 }}>
                                    {isConnected ? 'Connected' : 'Disconnected'}
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <ShieldCheck size={18} color="var(--color-green-primary)" />
                                    <span>Blockchain</span>
                                </div>
                                <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>Ganache Local</span>
                            </div>
                            {contractAddress && (
                                <div style={{ padding: '0.75rem', background: '#E0E7FF', borderRadius: '4px', fontSize: '0.75rem', color: '#4F46E5', marginTop: '1rem' }}>
                                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Contract Address:</p>
                                    <p style={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>{contractAddress}</p>
                                </div>
                            )}
                            <div style={{ padding: '0.75rem', background: '#E6F4EA', borderRadius: '4px', fontSize: '0.875rem', color: '#1E4620', marginTop: '1rem' }}>
                                Last sync: {new Date().toLocaleTimeString()}
                            </div>
                        </Card>

                        <Card title="Compliance Metrics">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.875rem' }}>Zero Interest (Riba-free)</span>
                                    <ShieldCheck size={18} color="var(--color-success)" />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.875rem' }}>Ujrah Fee Model</span>
                                    <ShieldCheck size={18} color="var(--color-success)" />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.875rem' }}>Gold-backed Collateral</span>
                                    <ShieldCheck size={18} color="var(--color-success)" />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.875rem' }}>Transparent Contract</span>
                                    <ShieldCheck size={18} color="var(--color-success)" />
                                </div>
                            </div>
                        </Card>

                        <Card title="Risk Alerts">
                            {allContracts.filter(c => !c.isPaid && !c.isActive).length > 0 ? (
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    <AlertTriangle size={20} color="var(--color-warning)" />
                                    <div>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Defaulted Contracts</p>
                                        <p style={{ fontSize: '0.75rem', color: '#666' }}>
                                            {allContracts.filter(c => !c.isPaid && !c.isActive).length} contract(s) need attention
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                    <ShieldCheck size={20} color="var(--color-success)" />
                                    <p style={{ fontSize: '0.875rem' }}>No alerts. All contracts healthy.</p>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default RegulatorDashboard;
