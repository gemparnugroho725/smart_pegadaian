import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useWeb3 } from '../contexts/Web3Context';
import contractData from '../contracts/GoldPawnContract.json';

export function useSmartContract() {
  const { provider, account, isConnected } = useWeb3();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initContract = async () => {
      if (isConnected && provider && account && contractData.address) {
        try {
          const signer = await provider.getSigner();
          const contractInstance = new ethers.Contract(
            contractData.address,
            contractData.abi,
            signer
          );
          setContract(contractInstance);
          console.log('Smart contract initialized:', contractData.address);
        } catch (err) {
          console.error('Error initializing contract:', err);
          setError(err.message);
        }
      } else {
        setContract(null);
        if (!contractData.address) {
          console.warn('Contract not deployed. Address:', contractData.address);
        }
      }
    };
    
    initContract();
  }, [isConnected, provider, account]);

  // Create new pawn contract
  const createPawnContract = async (goldWeight, goldPurity, loanAmount, ujrahAmount, tenor) => {
    if (!contract) {
      throw new Error('Contract not initialized. Please connect wallet.');
    }

    setLoading(true);
    setError(null);

    try {
      // Convert parameters to proper format
      const goldWeightScaled = Math.floor(goldWeight * 100); // e.g., 5.00g -> 500
      const loanAmountWei = ethers.parseEther(loanAmount.toString());
      const ujrahAmountWei = ethers.parseEther(ujrahAmount.toString());

      const tx = await contract.createContract(
        goldWeightScaled,
        goldPurity,
        loanAmountWei,
        ujrahAmountWei,
        tenor
      );

      const receipt = await tx.wait();
      
      // Get contract ID from event
      const event = receipt.logs.find(log => {
        try {
          return contract.interface.parseLog(log)?.name === 'ContractCreated';
        } catch {
          return false;
        }
      });

      let contractId = null;
      if (event) {
        const parsedEvent = contract.interface.parseLog(event);
        contractId = parsedEvent.args[0].toString();
      }

      setLoading(false);
      return { success: true, tx: receipt, contractId };
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Create pawn contract for borrower (Officer mode)
  const createPawnContractForBorrower = async (borrowerAddress, goldWeight, goldPurity, loanAmount, ujrahAmount, tenor) => {
    if (!contract) {
      throw new Error('Contract not initialized. Please connect wallet.');
    }

    setLoading(true);
    setError(null);

    try {
      // Validate borrower address
      if (!ethers.isAddress(borrowerAddress)) {
        throw new Error('Invalid borrower address');
      }

      // Convert parameters to proper format
      const goldWeightScaled = Math.floor(goldWeight * 100); // e.g., 5.00g -> 500
      const loanAmountWei = ethers.parseEther(loanAmount.toString());
      const ujrahAmountWei = ethers.parseEther(ujrahAmount.toString());

      const tx = await contract.createContractForBorrower(
        borrowerAddress,
        goldWeightScaled,
        goldPurity,
        loanAmountWei,
        ujrahAmountWei,
        tenor
      );

      const receipt = await tx.wait();
      
      // Get contract ID from event
      const event = receipt.logs.find(log => {
        try {
          return contract.interface.parseLog(log)?.name === 'ContractCreated';
        } catch {
          return false;
        }
      });

      let contractId = null;
      if (event) {
        const parsedEvent = contract.interface.parseLog(event);
        contractId = parsedEvent.args[0].toString();
      }

      setLoading(false);
      return { success: true, tx: receipt, contractId };
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Make payment
  const makePayment = async (contractId, amount) => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    setLoading(true);
    setError(null);

    try {
      const amountWei = ethers.parseEther(amount.toString());
      const tx = await contract.makePayment(contractId, { value: amountWei });
      const receipt = await tx.wait();

      setLoading(false);
      return { success: true, tx: receipt };
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Redeem gold
  const redeemGold = async (contractId) => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    setLoading(true);
    setError(null);

    try {
      const tx = await contract.redeemGold(contractId);
      const receipt = await tx.wait();

      setLoading(false);
      return { success: true, tx: receipt };
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Extend contract
  const extendContract = async (contractId, additionalMonths, payment) => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    setLoading(true);
    setError(null);

    try {
      const paymentWei = ethers.parseEther(payment.toString());
      const tx = await contract.extendContract(contractId, additionalMonths, { value: paymentWei });
      const receipt = await tx.wait();

      setLoading(false);
      return { success: true, tx: receipt };
    } catch (err) {
      setLoading(false);
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Get user contracts
  const getUserContracts = async (userAddress) => {
    if (!contract) return [];

    try {
      const contractIds = await contract.getUserContracts(userAddress || account);
      return contractIds.map(id => id.toString());
    } catch (err) {
      console.error('Error getting user contracts:', err);
      return [];
    }
  };

  // Get contract details
  const getContractDetails = async (contractId) => {
    if (!contract) return null;

    try {
      const details = await contract.getContract(contractId);
      
      return {
        id: details.id.toString(),
        borrower: details.borrower,
        goldWeight: Number(details.goldWeight) / 100, // Convert back to grams
        goldPurity: Number(details.goldPurity),
        loanAmount: ethers.formatEther(details.loanAmount),
        ujrahAmount: ethers.formatEther(details.ujrahAmount),
        tenor: Number(details.tenor),
        startTime: Number(details.startTime),
        lastPaymentTime: Number(details.lastPaymentTime),
        isActive: details.isActive,
        isPaid: details.isPaid
      };
    } catch (err) {
      console.error('Error getting contract details:', err);
      return null;
    }
  };

  // Check if contract is overdue
  const isContractOverdue = async (contractId) => {
    if (!contract) return false;

    try {
      return await contract.isOverdue(contractId);
    } catch (err) {
      console.error('Error checking overdue status:', err);
      return false;
    }
  };

  // Get all contract events (track record)
  const getAllContractEvents = async () => {
    if (!contract) return [];

    try {
      const events = [];
      
      // Get all event types from the contract
      const createdFilter = contract.filters.ContractCreated();
      const paymentFilter = contract.filters.PaymentMade();
      const redeemedFilter = contract.filters.ContractRedeemed();
      const extendedFilter = contract.filters.ContractExtended();

      // Query events from blockchain
      const createdEvents = await contract.queryFilter(createdFilter);
      const paymentEvents = await contract.queryFilter(paymentFilter);
      const redeemedEvents = await contract.queryFilter(redeemedFilter);
      const extendedEvents = await contract.queryFilter(extendedFilter);

      // Process ContractCreated events
      for (const event of createdEvents) {
        const block = await event.getBlock();
        events.push({
          type: 'ContractCreated',
          contractId: event.args[0].toString(),
          borrower: event.args[1],
          goldWeight: (Number(event.args[2]) / 100).toFixed(2),
          loanAmount: ethers.formatEther(event.args[3]),
          tenor: event.args[4].toString(),
          timestamp: block.timestamp,
          blockNumber: event.blockNumber,
          transactionHash: event.transactionHash
        });
      }

      // Process PaymentMade events
      for (const event of paymentEvents) {
        const block = await event.getBlock();
        events.push({
          type: 'PaymentMade',
          contractId: event.args[0].toString(),
          payer: event.args[1],
          amount: ethers.formatEther(event.args[2]),
          timestamp: block.timestamp,
          blockNumber: event.blockNumber,
          transactionHash: event.transactionHash
        });
      }

      // Process ContractRedeemed events
      for (const event of redeemedEvents) {
        const block = await event.getBlock();
        events.push({
          type: 'ContractRedeemed',
          contractId: event.args[0].toString(),
          borrower: event.args[1],
          timestamp: block.timestamp,
          blockNumber: event.blockNumber,
          transactionHash: event.transactionHash
        });
      }

      // Process ContractExtended events
      for (const event of extendedEvents) {
        const block = await event.getBlock();
        events.push({
          type: 'ContractExtended',
          contractId: event.args[0].toString(),
          additionalMonths: event.args[1].toString(),
          timestamp: block.timestamp,
          blockNumber: event.blockNumber,
          transactionHash: event.transactionHash
        });
      }

      // Sort by timestamp (newest first)
      events.sort((a, b) => b.timestamp - a.timestamp);

      return events;
    } catch (err) {
      console.error('Error fetching contract events:', err);
      return [];
    }
  };

  return {
    contract,
    loading,
    error,
    contractAddress: contractData.address,
    createPawnContract,
    createPawnContractForBorrower,
    makePayment,
    redeemGold,
    extendContract,
    getUserContracts,
    getContractDetails,
    isContractOverdue,
    getAllContractEvents
  };
}
