# Blockchain Setup Guide - Gold Pawn System

## Prerequisites
- Node.js installed
- MetaMask extension installed
- Ganache installed globally

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npm install
```

### 2. Start Ganache (Local Blockchain)
```bash
ganache
```
Keep this terminal running. Note the RPC server address (usually http://127.0.0.1:8545).

### 3. Configure MetaMask
1. Open MetaMask in your browser
2. Click network dropdown → "Add Network" → "Add a network manually"
3. Enter the following:
   - **Network Name**: Ganache Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 1337
   - **Currency Symbol**: ETH
4. Save and switch to Ganache Local network

### 4. Import Account from Ganache
1. In Ganache terminal, find "Private Keys" section
2. Copy one private key (starts with 0x...)
3. In MetaMask: Click avatar → "Import Account"
4. Paste private key → Import
5. You should see 100 ETH balance (default Ganache amount)

### 5. Compile Smart Contract
```bash
npx hardhat compile
```

### 6. Deploy Smart Contract to Ganache
```bash
npx hardhat run scripts/deploy.js --network ganache
```

You should see output like:
```
Deploying GoldPawnContract...
GoldPawnContract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Contract ABI and address saved to src/contracts/GoldPawnContract.json
```

### 7. Start React Application
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### 8. Test the System

#### Login
- Username: `nasabah`
- Password: `123456`

Or use other accounts:
- Officer: `petugas` / `123456`
- Regulator: `regulator` / `123456`

#### Connect Wallet
1. Click "Connect Wallet" button
2. MetaMask will pop up → Click "Next" → "Connect"
3. Your wallet address and ETH balance will appear

#### Create Pawn Contract
1. Go to Customer Dashboard
2. Click "Create Pawn" in Quick Actions
3. Enter:
   - Gold Weight: e.g., 5.00 grams
   - Purity: 24K
   - Tenor: 4 months
4. Click "Calculate Loan"
5. Review the calculation (loan amount in ETH)
6. Click "Create Smart Contract"
7. MetaMask will pop up → Confirm transaction
8. Wait for transaction confirmation
9. Contract will appear in the contracts table

#### View Contract on Blockchain
- Each contract gets a unique ID
- Transaction hash is recorded permanently
- All data is stored on Ganache blockchain

## Troubleshooting

### "Contract not deployed" error
- Make sure you ran: `npx hardhat run scripts/deploy.js --network ganache`
- Check that `src/contracts/GoldPawnContract.json` file exists

### MetaMask connection fails
- Ensure Ganache is running
- Check MetaMask is on "Ganache Local" network (Chain ID: 1337)
- Verify RPC URL is http://127.0.0.1:8545

### Transaction fails
- Check you have enough ETH in your MetaMask account
- Ensure Ganache is still running
- Try refreshing the page and reconnecting wallet

### Balance shows 0 ETH
- Import the correct account from Ganache using private key
- Switch to "Ganache Local" network in MetaMask

## Smart Contract Functions

The deployed contract supports:
- ✅ **createContract**: Create new pawn contract
- ✅ **makePayment**: Pay loan + ujrah to redeem gold
- ✅ **redeemGold**: Claim gold after payment
- ✅ **extendContract**: Extend tenor with additional ujrah
- ✅ **getUserContracts**: Get all contracts for a user
- ✅ **getContract**: Get contract details
- ✅ **isOverdue**: Check if contract is overdue

## Development Notes

### Reset Blockchain (if needed)
1. Stop Ganache (Ctrl+C)
2. Restart: `ganache`
3. Redeploy contract: `npx hardhat run scripts/deploy.js --network ganache`
4. Refresh browser and reconnect wallet

### Contract Address
The contract address changes every time you redeploy. The app automatically uses the latest deployed address from `src/contracts/GoldPawnContract.json`.

### Gas Costs
All transactions on Ganache are free (no real money involved). This is for testing only.

## Production Deployment

For production (real blockchain):
1. Update `hardhat.config.js` with mainnet/testnet RPC
2. Use secure private key management (never commit private keys!)
3. Deploy to testnet first (Sepolia, Goerli)
4. Audit smart contract before mainnet deployment
5. Consider using upgradeable contracts pattern

## Support

If you encounter issues:
1. Check Ganache is running
2. Verify MetaMask network settings
3. Check browser console for errors
4. Ensure all dependencies are installed
