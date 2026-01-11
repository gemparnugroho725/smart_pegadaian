// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract GoldPawnContract {
    
    struct PawnContract {
        uint256 id;
        address borrower;
        uint256 goldWeight; // in grams (scaled by 100, e.g., 500 = 5.00g)
        uint256 goldPurity; // 24, 22, or 18 karat
        uint256 loanAmount; // in Wei
        uint256 ujrahAmount; // ujrah (fee) in Wei
        uint256 tenor; // in months
        uint256 startTime;
        uint256 lastPaymentTime;
        bool isActive;
        bool isPaid;
    }
    
    uint256 public contractCounter;
    mapping(uint256 => PawnContract) public contracts;
    mapping(address => uint256[]) public userContracts;
    
    event ContractCreated(
        uint256 indexed contractId,
        address indexed borrower,
        uint256 goldWeight,
        uint256 loanAmount,
        uint256 tenor
    );
    
    event PaymentMade(
        uint256 indexed contractId,
        address indexed payer,
        uint256 amount,
        uint256 timestamp
    );
    
    event ContractRedeemed(
        uint256 indexed contractId,
        address indexed borrower,
        uint256 timestamp
    );
    
    event ContractExtended(
        uint256 indexed contractId,
        uint256 newTenor,
        uint256 timestamp
    );
    
    // Create new pawn contract
    function createContract(
        uint256 _goldWeight,
        uint256 _goldPurity,
        uint256 _loanAmount,
        uint256 _ujrahAmount,
        uint256 _tenor
    ) public returns (uint256) {
        contractCounter++;
        
        PawnContract memory newContract = PawnContract({
            id: contractCounter,
            borrower: msg.sender,
            goldWeight: _goldWeight,
            goldPurity: _goldPurity,
            loanAmount: _loanAmount,
            ujrahAmount: _ujrahAmount,
            tenor: _tenor,
            startTime: block.timestamp,
            lastPaymentTime: block.timestamp,
            isActive: true,
            isPaid: false
        });
        
        contracts[contractCounter] = newContract;
        userContracts[msg.sender].push(contractCounter);
        
        emit ContractCreated(contractCounter, msg.sender, _goldWeight, _loanAmount, _tenor);
        
        return contractCounter;
    }

    // Create pawn contract for borrower (Officer mode)
    // This allows an officer to create a contract on behalf of a customer
    function createContractForBorrower(
        address _borrower,
        uint256 _goldWeight,
        uint256 _goldPurity,
        uint256 _loanAmount,
        uint256 _ujrahAmount,
        uint256 _tenor
    ) public returns (uint256) {
        require(_borrower != address(0), "Invalid borrower address");
        
        contractCounter++;
        
        PawnContract memory newContract = PawnContract({
            id: contractCounter,
            borrower: _borrower,
            goldWeight: _goldWeight,
            goldPurity: _goldPurity,
            loanAmount: _loanAmount,
            ujrahAmount: _ujrahAmount,
            tenor: _tenor,
            startTime: block.timestamp,
            lastPaymentTime: block.timestamp,
            isActive: true,
            isPaid: false
        });
        
        contracts[contractCounter] = newContract;
        userContracts[_borrower].push(contractCounter);
        
        emit ContractCreated(contractCounter, _borrower, _goldWeight, _loanAmount, _tenor);
        
        return contractCounter;
    }
    
    // Make payment (repay loan + ujrah)
    function makePayment(uint256 _contractId) public payable {
        PawnContract storage pawnContract = contracts[_contractId];
        
        require(pawnContract.isActive, "Contract is not active");
        require(msg.sender == pawnContract.borrower, "Only borrower can make payment");
        require(!pawnContract.isPaid, "Contract already paid");
        
        uint256 totalDue = pawnContract.loanAmount + pawnContract.ujrahAmount;
        require(msg.value >= totalDue, "Insufficient payment amount");
        
        pawnContract.isPaid = true;
        pawnContract.lastPaymentTime = block.timestamp;
        
        emit PaymentMade(_contractId, msg.sender, msg.value, block.timestamp);
        
        // Return excess payment
        if (msg.value > totalDue) {
            payable(msg.sender).transfer(msg.value - totalDue);
        }
    }
    
    // Redeem gold after payment
    function redeemGold(uint256 _contractId) public {
        PawnContract storage pawnContract = contracts[_contractId];
        
        require(pawnContract.isActive, "Contract is not active");
        require(msg.sender == pawnContract.borrower, "Only borrower can redeem");
        require(pawnContract.isPaid, "Payment required before redemption");
        
        pawnContract.isActive = false;
        
        emit ContractRedeemed(_contractId, msg.sender, block.timestamp);
    }
    
    // Extend contract tenor
    function extendContract(uint256 _contractId, uint256 _additionalMonths) public payable {
        PawnContract storage pawnContract = contracts[_contractId];
        
        require(pawnContract.isActive, "Contract is not active");
        require(msg.sender == pawnContract.borrower, "Only borrower can extend");
        require(!pawnContract.isPaid, "Contract already paid");
        
        // Calculate additional ujrah for extension
        uint256 additionalUjrah = (pawnContract.ujrahAmount * _additionalMonths) / pawnContract.tenor;
        require(msg.value >= additionalUjrah, "Insufficient payment for extension");
        
        pawnContract.tenor += _additionalMonths;
        pawnContract.ujrahAmount += additionalUjrah;
        pawnContract.lastPaymentTime = block.timestamp;
        
        emit ContractExtended(_contractId, pawnContract.tenor, block.timestamp);
        
        // Return excess payment
        if (msg.value > additionalUjrah) {
            payable(msg.sender).transfer(msg.value - additionalUjrah);
        }
    }
    
    // Get user's contracts
    function getUserContracts(address _user) public view returns (uint256[] memory) {
        return userContracts[_user];
    }
    
    // Get contract details
    function getContract(uint256 _contractId) public view returns (PawnContract memory) {
        return contracts[_contractId];
    }
    
    // Check if contract is overdue
    function isOverdue(uint256 _contractId) public view returns (bool) {
        PawnContract memory pawnContract = contracts[_contractId];
        if (!pawnContract.isActive || pawnContract.isPaid) {
            return false;
        }
        
        uint256 dueDate = pawnContract.startTime + (pawnContract.tenor * 30 days);
        return block.timestamp > dueDate;
    }
    
    // Get contract count
    function getContractCount() public view returns (uint256) {
        return contractCounter;
    }
}
