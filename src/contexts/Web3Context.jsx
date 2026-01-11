import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [provider, setProvider] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  // Connect to wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const web3Provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await web3Provider.send("eth_requestAccounts", []);
        const network = await web3Provider.getNetwork();
        const balance = await web3Provider.getBalance(accounts[0]);
        
        setProvider(web3Provider);
        setAccount(accounts[0]);
        setBalance(ethers.formatEther(balance));
        setChainId(network.chainId.toString());
        setIsConnected(true);
        
        return { success: true, address: accounts[0] };
      } catch (err) {
        console.error('Error connecting wallet:', err);
        return { success: false, error: err.message };
      }
    } else {
      return { success: false, error: 'MetaMask tidak ditemukan' };
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null);
    setBalance('0');
    setProvider(null);
    setChainId(null);
    setIsConnected(false);
  };

  // Update balance
  const updateBalance = async () => {
    if (provider && account) {
      try {
        const balance = await provider.getBalance(account);
        setBalance(ethers.formatEther(balance));
      } catch (err) {
        console.error('Error updating balance:', err);
      }
    }
  };

  // Listen to account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          setAccount(accounts[0]);
          updateBalance();
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, []);

  // Auto-update balance every 10 seconds
  useEffect(() => {
    if (isConnected && account) {
      const interval = setInterval(updateBalance, 10000);
      return () => clearInterval(interval);
    }
  }, [isConnected, account]);

  const value = {
    account,
    balance,
    provider,
    chainId,
    isConnected,
    connectWallet,
    disconnectWallet,
    updateBalance
  };

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>;
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider');
  }
  return context;
}
