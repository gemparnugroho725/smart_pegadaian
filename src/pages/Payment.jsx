import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';

const Payment = () => {
    const { id } = useParams();
    const [step, setStep] = useState(1); // 1: Review, 2: Processing, 3: Success

    const handlePay = () => {
        setStep(2);
        setTimeout(() => {
            setStep(3);
        }, 2000);
    };

    const formatIDR = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

    return (
        <Layout role="customer">
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <Link to="/customer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', fontSize: '0.875rem' }}>
                        <ArrowLeft size={16} /> Kembali ke Dashboard
                    </Link>
                </div>

                {step === 1 && (
                    <Card title={`Pembayaran - ${id}`}>
                        <div style={{ padding: '1rem', background: '#F8F9FA', borderRadius: '8px', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#666' }}>Pokok Pinjaman</span>
                                <span style={{ fontWeight: 600 }}>{formatIDR(5000000)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#666' }}>Ujrah (2 bulan berjalan)</span>
                                <span style={{ fontWeight: 600 }}>{formatIDR(100000)}</span>
                            </div>
                            <div style={{ borderTop: '1px dashed #ccc', margin: '1rem 0' }}></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>Total Tagihan</span>
                                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-green-primary)' }}>{formatIDR(5100000)}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', background: '#FFF4E5', padding: '1rem', borderRadius: '8px', alignItems: 'start', marginBottom: '1.5rem' }}>
                            <AlertCircle color="#B06000" size={24} style={{ flexShrink: 0 }} />
                            <div>
                                <h4 style={{ color: '#B06000', marginBottom: '0.25rem', fontWeight: 600 }}>Blockchain Transaction</h4>
                                <p style={{ fontSize: '0.875rem', color: '#666' }}>
                                    Pembayaran ini akan dicatat secara permanen di Smart Contract. Pastikan nominal dan data sudah benar karena aksi ini tidak dapat dibatalkan.
                                </p>
                            </div>
                        </div>

                        <Button variant="primary" style={{ width: '100%', padding: '1rem' }} onClick={handlePay}>
                            Confirm & Pay
                        </Button>
                    </Card>
                )}

                {step === 2 && (
                    <Card>
                        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                            <div style={{ width: '48px', height: '48px', border: '4px solid #eee', borderTopColor: 'var(--color-gold-primary)', borderRadius: '50%', margin: '0 auto 1.5rem', animation: 'spin 1s linear infinite' }}></div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Processing Smart Contract...</h3>
                            <p style={{ color: '#666', marginTop: '0.5rem' }}>Writing transaction to block #892912</p>
                            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                        </div>
                    </Card>
                )}

                {step === 3 && (
                    <Card>
                        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                            <CheckCircle size={64} color="var(--color-success)" style={{ margin: '0 auto 1.5rem' }} />
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-green-primary)' }}>Pembayaran Berhasil!</h3>
                            <p style={{ color: '#666', marginTop: '0.5rem', marginBottom: '2rem' }}>
                                Gadai Anda telah lunas. Aset emas Anda siap untuk diambil.
                            </p>

                            <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'left' }}>
                                <p style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase' }}>Transaction Hash</p>
                                <p style={{ fontFamily: 'monospace', wordBreak: 'break-all', color: '#333' }}>
                                    0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925
                                </p>
                            </div>

                            <Link to="/customer">
                                <Button variant="outline">Kembali ke Dashboard</Button>
                            </Link>
                        </div>
                    </Card>
                )}

            </div>
        </Layout>
    );
};

export default Payment;
