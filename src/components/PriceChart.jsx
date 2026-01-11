import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from './Card';
import { TrendingUp, Globe, Info } from 'lucide-react';

const PriceChart = () => {
    const [range, setRange] = useState('1M');

    // Mock Data Generators (Same logic, new styling)
    const generateData = (days, startPrice) => {
        const data = [];
        let price = startPrice;
        for (let i = 0; i < days; i++) {
            const change = (Math.random() - 0.45) * 5000;
            price += change;
            data.push({
                name: `Day ${i + 1}`,
                price: Math.round(price),
                date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
            });
        }
        return data;
    };

    const dataMap = {
        '1D': generateData(24, 1148000),
        '7D': generateData(7, 1145000),
        '1M': generateData(30, 1130000),
        '6M': generateData(180, 1050000),
    };

    const currentData = dataMap[range];
    const latestPrice = currentData[currentData.length - 1].price;
    const startPrice = currentData[0].price;
    const change = latestPrice - startPrice;
    const changePercent = ((change / startPrice) * 100).toFixed(2);

    const formatIDR = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

    return (
        <Card className="h-full">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC' }}>
                        Gold Price Oracle
                        <Info size={14} color="#64748B" title="Chainlink Oracle Feed" />
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginTop: '0.25rem' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-gold-primary)', textShadow: '0 0 10px rgba(212, 175, 55, 0.3)' }}>
                            {formatIDR(latestPrice)}
                        </span>
                        <span style={{
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            color: change >= 0 ? 'var(--color-cyan-primary)' : 'var(--color-error)',
                            display: 'flex', alignItems: 'center', gap: '2px'
                        }}>
                            {change >= 0 ? <TrendingUp size={14} /> : null}
                            {change > 0 ? '+' : ''}{changePercent}%
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '2px' }}>
                    {['1D', '7D', '1M', '6M'].map((r) => (
                        <button
                            key={r}
                            onClick={() => setRange(r)}
                            style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '4px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                backgroundColor: range === r ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: range === r ? 'white' : '#64748B',
                                transition: 'all 0.2s'
                            }}
                        >
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ width: '100%', height: '300px' }}>
                <ResponsiveContainer>
                    <AreaChart data={currentData}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey={range === '1D' ? 'name' : 'date'}
                            tick={{ fontSize: 10, fill: '#64748B' }}
                            stroke="rgba(255,255,255,0.1)"
                            minTickGap={30}
                        />
                        <YAxis
                            domain={['auto', 'auto']}
                            tick={{ fontSize: 10, fill: '#64748B' }}
                            stroke="rgba(255,255,255,0.1)"
                            tickFormatter={(val) => `${val / 1000}k`}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#0F172A', color: 'white' }}
                            itemStyle={{ color: '#D4AF37' }}
                            labelStyle={{ color: '#94A3B8', marginBottom: '0.5rem' }}
                            formatter={(value) => [formatIDR(value), 'Price']}
                        />
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#D4AF37"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default PriceChart;
