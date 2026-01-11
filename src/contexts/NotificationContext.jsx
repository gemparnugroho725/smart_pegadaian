import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSmartContract } from '../hooks/useSmartContract';
import { useWeb3 } from './Web3Context';

const NotificationContext = createContext();

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const { contract, contractAddress } = useSmartContract();
    const { isConnected } = useWeb3();

    // Listen to blockchain events
    useEffect(() => {
        if (!contract || !contractAddress || !isConnected) return;

        const handleContractCreated = (contractId, borrower, goldWeight, loanAmount, tenor, event) => {
            addNotification({
                id: Date.now(),
                type: 'contract_created',
                title: 'New Pawn Contract Created',
                message: `Contract #${contractId.toString()} created by ${borrower.slice(0, 6)}...${borrower.slice(-4)}`,
                contractId: contractId.toString(),
                borrower: borrower,
                goldWeight: (Number(goldWeight) / 100).toFixed(2),
                loanAmount: loanAmount.toString(),
                tenor: tenor.toString(),
                timestamp: Date.now(),
                isRead: false,
                txHash: event.log.transactionHash
            });
        };

        const handlePaymentMade = (contractId, payer, amount, event) => {
            addNotification({
                id: Date.now(),
                type: 'payment_made',
                title: 'Payment Received',
                message: `Payment for Contract #${contractId.toString()} from ${payer.slice(0, 6)}...${payer.slice(-4)}`,
                contractId: contractId.toString(),
                payer: payer,
                amount: amount.toString(),
                timestamp: Date.now(),
                isRead: false,
                txHash: event.log.transactionHash
            });
        };

        const handleContractExtended = (contractId, additionalMonths, event) => {
            addNotification({
                id: Date.now(),
                type: 'contract_extended',
                title: 'Contract Extended',
                message: `Contract #${contractId.toString()} extended by ${additionalMonths.toString()} months`,
                contractId: contractId.toString(),
                additionalMonths: additionalMonths.toString(),
                timestamp: Date.now(),
                isRead: false,
                txHash: event.log.transactionHash
            });
        };

        // Subscribe to events
        contract.on('ContractCreated', handleContractCreated);
        contract.on('PaymentMade', handlePaymentMade);
        contract.on('ContractExtended', handleContractExtended);

        // Cleanup
        return () => {
            contract.off('ContractCreated', handleContractCreated);
            contract.off('PaymentMade', handlePaymentMade);
            contract.off('ContractExtended', handleContractExtended);
        };
    }, [contract, contractAddress, isConnected]);

    // Update unread count
    useEffect(() => {
        setUnreadCount(notifications.filter(n => !n.isRead).length);
    }, [notifications]);

    const addNotification = (notification) => {
        setNotifications(prev => [notification, ...prev]);
        
        // Show browser notification if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title, {
                body: notification.message,
                icon: '/favicon.ico'
            });
        }
    };

    const markAsRead = (notificationId) => {
        setNotifications(prev =>
            prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
        );
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    };

    const clearNotification = (notificationId) => {
        setNotifications(prev => prev.filter(n => n.id !== notificationId));
    };

    const clearAllNotifications = () => {
        setNotifications([]);
    };

    // Request notification permission on mount
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    return (
        <NotificationContext.Provider
            value={{
                notifications,
                unreadCount,
                addNotification,
                markAsRead,
                markAllAsRead,
                clearNotification,
                clearAllNotifications
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
};
