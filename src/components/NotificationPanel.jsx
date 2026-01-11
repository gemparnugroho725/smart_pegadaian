import React, { useState } from 'react';
import { Bell, X, Check, CheckCheck, Trash2, FileText, CreditCard, Calendar } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationContext';
import { formatETH } from '../utils/currency';
import { ethers } from 'ethers';

const NotificationPanel = () => {
    const { 
        notifications, 
        unreadCount, 
        markAsRead, 
        markAllAsRead, 
        clearNotification, 
        clearAllNotifications 
    } = useNotifications();
    
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('all'); // all, contract_created, payment_made, contract_extended

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'contract_created':
                return <FileText size={20} />;
            case 'payment_made':
                return <CreditCard size={20} />;
            case 'contract_extended':
                return <Calendar size={20} />;
            default:
                return <Bell size={20} />;
        }
    };

    const getNotificationColor = (type) => {
        switch (type) {
            case 'contract_created':
                return '#009A44';
            case 'payment_made':
                return '#06B6D4';
            case 'contract_extended':
                return '#F59E0B';
            default:
                return '#6B6B6B';
        }
    };

    const formatTimestamp = (timestamp) => {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    const filteredNotifications = filter === 'all' 
        ? notifications 
        : notifications.filter(n => n.type === filter);

    return (
        <div style={{ position: 'relative' }}>
            {/* Bell Icon with Badge */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'relative',
                    padding: '0.5rem',
                    background: 'white',
                    border: '1px solid #E8E8E8',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#F7F7F7'}
                onMouseOut={(e) => e.currentTarget.style.background = 'white'}
            >
                <Bell size={20} color="#1a1a1a" />
                {unreadCount > 0 && (
                    <div style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        background: '#EF4444',
                        color: 'white',
                        fontSize: '0.625rem',
                        fontWeight: 700,
                        borderRadius: '99px',
                        minWidth: '18px',
                        height: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0 4px'
                    }}>
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </div>
                )}
            </button>

            {/* Notification Panel */}
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    width: '420px',
                    maxHeight: '600px',
                    background: 'white',
                    border: '1px solid #E8E8E8',
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '1rem 1.25rem',
                        borderBottom: '1px solid #E8E8E8',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                                Notifications
                            </h3>
                            <p style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>
                                {unreadCount} unread
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {unreadCount > 0 && (
                                <button
                                    onClick={markAllAsRead}
                                    style={{
                                        padding: '0.5rem',
                                        background: 'transparent',
                                        border: 'none',
                                        borderRadius: '6px',
                                        cursor: 'pointer',
                                        color: '#009A44',
                                        fontSize: '0.75rem',
                                        fontWeight: 600
                                    }}
                                    title="Mark all as read"
                                >
                                    <CheckCheck size={16} />
                                </button>
                            )}
                            {notifications.length > 0 && (
                                <button
                                    onClick={clearAllNotifications}
                                    style={{
                                        padding: '0.5rem',
                                        background: 'transparent',
                                        border: 'none',
                                        borderRadius: '6px',
                                        cursor: 'pointer',
                                        color: '#EF4444',
                                        fontSize: '0.75rem',
                                        fontWeight: 600
                                    }}
                                    title="Clear all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div style={{
                        padding: '0.75rem 1.25rem',
                        borderBottom: '1px solid #E8E8E8',
                        display: 'flex',
                        gap: '0.5rem',
                        overflowX: 'auto'
                    }}>
                        <button
                            onClick={() => setFilter('all')}
                            style={{
                                padding: '0.375rem 0.75rem',
                                background: filter === 'all' ? '#009A44' : 'transparent',
                                color: filter === 'all' ? 'white' : '#6B6B6B',
                                border: '1px solid',
                                borderColor: filter === 'all' ? '#009A44' : '#E8E8E8',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter('contract_created')}
                            style={{
                                padding: '0.375rem 0.75rem',
                                background: filter === 'contract_created' ? '#009A44' : 'transparent',
                                color: filter === 'contract_created' ? 'white' : '#6B6B6B',
                                border: '1px solid',
                                borderColor: filter === 'contract_created' ? '#009A44' : '#E8E8E8',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Contracts
                        </button>
                        <button
                            onClick={() => setFilter('payment_made')}
                            style={{
                                padding: '0.375rem 0.75rem',
                                background: filter === 'payment_made' ? '#009A44' : 'transparent',
                                color: filter === 'payment_made' ? 'white' : '#6B6B6B',
                                border: '1px solid',
                                borderColor: filter === 'payment_made' ? '#009A44' : '#E8E8E8',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Payments
                        </button>
                        <button
                            onClick={() => setFilter('contract_extended')}
                            style={{
                                padding: '0.375rem 0.75rem',
                                background: filter === 'contract_extended' ? '#009A44' : 'transparent',
                                color: filter === 'contract_extended' ? 'white' : '#6B6B6B',
                                border: '1px solid',
                                borderColor: filter === 'contract_extended' ? '#009A44' : '#E8E8E8',
                                borderRadius: '6px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                whiteSpace: 'nowrap'
                            }}
                        >
                            Extensions
                        </button>
                    </div>

                    {/* Notifications List */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        maxHeight: '400px'
                    }}>
                        {filteredNotifications.length === 0 ? (
                            <div style={{
                                padding: '3rem 1.25rem',
                                textAlign: 'center',
                                color: '#94A3B8'
                            }}>
                                <Bell size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                                <p style={{ fontSize: '0.875rem' }}>No notifications</p>
                            </div>
                        ) : (
                            filteredNotifications.map(notification => (
                                <div
                                    key={notification.id}
                                    onClick={() => !notification.isRead && markAsRead(notification.id)}
                                    style={{
                                        padding: '1rem 1.25rem',
                                        borderBottom: '1px solid #F7F7F7',
                                        background: notification.isRead ? 'white' : '#F0F9FF',
                                        cursor: 'pointer',
                                        transition: 'background 0.2s'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.background = '#F7F7F7'}
                                    onMouseOut={(e) => e.currentTarget.style.background = notification.isRead ? 'white' : '#F0F9FF'}
                                >
                                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                                        {/* Icon */}
                                        <div style={{
                                            padding: '0.5rem',
                                            borderRadius: '8px',
                                            background: `${getNotificationColor(notification.type)}15`,
                                            color: getNotificationColor(notification.type),
                                            height: 'fit-content'
                                        }}>
                                            {getNotificationIcon(notification.type)}
                                        </div>

                                        {/* Content */}
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.25rem' }}>
                                                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1a1a1a' }}>
                                                    {notification.title}
                                                </h4>
                                                {!notification.isRead && (
                                                    <div style={{
                                                        width: '8px',
                                                        height: '8px',
                                                        borderRadius: '50%',
                                                        background: '#06B6D4',
                                                        flexShrink: 0,
                                                        marginLeft: '0.5rem'
                                                    }} />
                                                )}
                                            </div>
                                            <p style={{ fontSize: '0.75rem', color: '#6B6B6B', marginBottom: '0.5rem' }}>
                                                {notification.message}
                                            </p>

                                            {/* Details based on type */}
                                            {notification.type === 'contract_created' && (
                                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.5rem' }}>
                                                    <div>Gold: {notification.goldWeight}g</div>
                                                    <div>Loan: {formatETH(notification.loanAmount)}</div>
                                                    <div>Tenor: {notification.tenor} months</div>
                                                </div>
                                            )}

                                            {notification.type === 'payment_made' && (
                                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.5rem' }}>
                                                    <div>Amount: {formatETH(notification.amount)}</div>
                                                </div>
                                            )}

                                            {notification.type === 'contract_extended' && (
                                                <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '0.5rem' }}>
                                                    <div>Extension: +{notification.additionalMonths} months</div>
                                                </div>
                                            )}

                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span style={{ fontSize: '0.625rem', color: '#94A3B8' }}>
                                                    {formatTimestamp(notification.timestamp)}
                                                </span>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        clearNotification(notification.id);
                                                    }}
                                                    style={{
                                                        padding: '0.25rem',
                                                        background: 'transparent',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        color: '#94A3B8',
                                                        borderRadius: '4px'
                                                    }}
                                                    title="Dismiss"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* Overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 999
                    }}
                />
            )}
        </div>
    );
};

export default NotificationPanel;
