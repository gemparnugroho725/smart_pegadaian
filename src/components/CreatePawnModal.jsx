import React, { useState } from 'react';
import { X, Calculator, User } from 'lucide-react';
import { useSmartContract } from '../hooks/useSmartContract';
import { useWeb3 } from '../contexts/Web3Context';
import { formatIDR, formatETH, goldToETH } from '../utils/currency';

const CreatePawnModal = ({ isOpen, onClose, onSuccess, isOfficerMode = false }) => {
  const [goldWeight, setGoldWeight] = useState('');
  const [goldPurity, setGoldPurity] = useState(24);
  const [tenor, setTenor] = useState(4);
  const [borrowerAddress, setBorrowerAddress] = useState('');
  const [calculation, setCalculation] = useState(null);
  const { createPawnContract, createPawnContractForBorrower, loading } = useSmartContract();
  const { account } = useWeb3();

  const calculateLoan = () => {
    const weight = parseFloat(goldWeight);
    if (!weight || weight <= 0) return;

    const goldPriceIDR = 1150000; // Price per gram in IDR
    const goldValue = weight * goldPriceIDR * (goldPurity / 24);
    const maxLoan = goldValue * 0.85; // 85% LTV
    const ujrah = goldValue * 0.008 * (tenor / 4); // 0.8% per 4 months
    
    // Convert to ETH
    const loanAmountETH = goldToETH(weight * (goldPurity / 24), goldPriceIDR) * 0.85;
    const ujrahETH = loanAmountETH * 0.008 * (tenor / 4);

    setCalculation({
      goldValue,
      goldValueETH: goldToETH(weight * (goldPurity / 24), goldPriceIDR),
      maxLoan,
      loanAmountETH,
      ujrah,
      ujrahETH
    });
  };

  const handleCreate = async () => {
    if (!calculation) {
      alert('Please calculate loan first');
      return;
    }

    // Validate borrower address in officer mode
    if (isOfficerMode) {
      if (!borrowerAddress || borrowerAddress.trim() === '') {
        alert('Please enter customer wallet address');
        return;
      }
      if (!borrowerAddress.startsWith('0x') || borrowerAddress.length !== 42) {
        alert('Invalid Ethereum address format');
        return;
      }
    }

    try {
      let result;
      
      if (isOfficerMode) {
        // Officer creates contract for customer
        result = await createPawnContractForBorrower(
          borrowerAddress,
          parseFloat(goldWeight),
          goldPurity,
          calculation.loanAmountETH,
          calculation.ujrahETH,
          tenor
        );
      } else {
        // Customer creates their own contract
        result = await createPawnContract(
          parseFloat(goldWeight),
          goldPurity,
          calculation.loanAmountETH,
          calculation.ujrahETH,
          tenor
        );
      }

      if (result.success) {
        alert(`Contract created successfully!\nContract ID: ${result.contractId}\nCustomer: ${isOfficerMode ? borrowerAddress : account}\nTransaction: ${result.tx.hash}`);
        onSuccess && onSuccess(result);
        onClose();
        // Reset form
        setGoldWeight('');
        setBorrowerAddress('');
        setCalculation(null);
      } else {
        alert(`Failed to create contract: ${result.error}`);
      }
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        padding: '2rem',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#009A44' }}>
            {isOfficerMode ? 'Create Pawn Contract (Officer Mode)' : 'Create Pawn Contract'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} color="#6B6B6B" />
          </button>
        </div>

        {isOfficerMode && (
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: '#2B2B2B' }}>
              <User size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
              Customer Wallet Address
            </label>
            <input
              type="text"
              value={borrowerAddress}
              onChange={(e) => setBorrowerAddress(e.target.value)}
              placeholder="0x..."
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1.5px solid #009A44',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontFamily: 'monospace'
              }}
            />
            <p style={{ fontSize: '0.75rem', color: '#6B6B6B', marginTop: '0.25rem' }}>
              Enter the Ethereum address of the customer who will receive this loan
            </p>
          </div>
        )}

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: '#2B2B2B' }}>
            Gold Weight (grams)
          </label>
          <input
            type="number"
            step="0.01"
            value={goldWeight}
            onChange={(e) => setGoldWeight(e.target.value)}
            placeholder="e.g., 5.00"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1.5px solid #009A44',
              borderRadius: '8px',
              fontSize: '1rem'
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: '#2B2B2B' }}>
              Purity (Karat)
            </label>
            <select
              value={goldPurity}
              onChange={(e) => setGoldPurity(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1.5px solid #009A44',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            >
              <option value={24}>24K (99.9%)</option>
              <option value={22}>22K (91.6%)</option>
              <option value={18}>18K (75.0%)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', color: '#2B2B2B' }}>
              Tenor (Months)
            </label>
            <select
              value={tenor}
              onChange={(e) => setTenor(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1.5px solid #009A44',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            >
              <option value={4}>4 Months</option>
              <option value={12}>12 Months</option>
            </select>
          </div>
        </div>

        <button
          onClick={calculateLoan}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: '#6ABB45',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <Calculator size={20} /> Calculate Loan
        </button>

        {calculation && (
          <div style={{
            background: '#F0F9F4',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: '#009A44' }}>
              Calculation Result
            </h3>
            <div style={{ fontSize: '0.875rem', color: '#2B2B2B' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Gold Value:</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600 }}>{formatIDR(calculation.goldValue)}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>{formatETH(calculation.goldValueETH)}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Max Loan (85%):</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: '#009A44' }}>{formatIDR(calculation.maxLoan)}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>{formatETH(calculation.loanAmountETH)}</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Ujrah Fee:</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600 }}>{formatIDR(calculation.ujrah)}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6B6B6B' }}>{formatETH(calculation.ujrahETH)}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleCreate}
          disabled={!calculation || loading}
          style={{
            width: '100%',
            padding: '1rem',
            background: calculation && !loading ? '#009A44' : '#D0D0D0',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: calculation && !loading ? 'pointer' : 'not-allowed',
            opacity: calculation && !loading ? 1 : 0.6
          }}
        >
          {loading ? 'Creating Contract...' : 'Create Smart Contract'}
        </button>

        <p style={{ fontSize: '0.75rem', color: '#6B6B6B', marginTop: '1rem', textAlign: 'center' }}>
          Transaction will be recorded permanently on blockchain
        </p>
      </div>
    </div>
  );
};

export default CreatePawnModal;
