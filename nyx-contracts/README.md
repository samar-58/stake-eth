# Nyx Stake Smart Contracts

The smart contract layer of the Nyx ETH staking protocol, built with Foundry for maximum performance and security.

## 📁 Contract Architecture

### Core Contracts

- **`nyxStake.sol`** - Main staking contract with reward distribution logic
- **`nyxETH.sol`** - ERC20 token contract for distributing staking rewards

### Contract Features

#### nyxStake Contract
- **ETH Staking**: Users can deposit ETH to start earning rewards
- **Flexible Unstaking**: Withdraw ETH anytime without lock-up periods
- **Real-time Rewards**: Automatic reward calculation based on staking duration
- **Multi-user Support**: Handles multiple stakers simultaneously
- **Reward Rate**: 1 ETH per second per staked ETH (for testing purposes)

#### nyxETH Contract  
- **ERC20 Compliance**: Standard ERC20 token implementation
- **Minting Control**: Only staking contract can mint tokens
- **Authority Management**: Change staking contract address if needed

## 🚀 Development

### Prerequisites

- Foundry installed
- Node.js (for package management)
- Sepolia testnet access for deployment

### Commands

```bash
# Install dependencies
npm install

# Build contracts
forge build

# Run tests
forge test

# Run specific test
forge test -m "test_stake"

# Deploy to Sepolia
forge script script/nyxStake.s.sol:CounterScript \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast --verify
```

### Environment Variables

Create a `.env` file with:
```bash
SEPOLIA_RPC_URL="your_sepolia_rpc_url"
PRIVATE_KEY="your_private_key"
```

## 🧪 Testing

The contract includes comprehensive test coverage:

- **40+ Test Cases**: Covering all contract functionality
- **Multi-user Scenarios**: Testing concurrent staking operations  
- **Edge Cases**: Zero amounts, insufficient funds, etc.
- **Reward Calculations**: Complex staking and unstaking scenarios
- **Security**: Input validation and error handling

### Test Categories

1. **Basic Operations**: Stake, unstake, claim rewards
2. **Multi-user**: Concurrent staking from different addresses
3. **Reward Logic**: Complex reward calculations over time
4. **Error Handling**: Invalid inputs and edge cases
5. **State Management**: UserInfo tracking and updates

## 🔗 Deployed Contracts (Sepolia)

- **nyxStake**: [`0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22`](https://sepolia.etherscan.io/address/0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22)
- **NyxETH Token**: [`0x6bedbf75b057bb866d869845bbd90304be89f674`](https://sepolia.etherscan.io/address/0x6bedbf75b057bb866d869845bbd90304be89f674)

## 🏗️ Architecture Details

### Reward Mechanism

The protocol uses a time-based reward system:

```solidity
uint256 additionalReward = (user.stakedAmount * timeDiff) / REWARD_DIVISOR;
```

Where:
- `user.stakedAmount`: Current staked ETH amount
- `timeDiff`: Time elapsed since last update
- `REWARD_DIVISOR`: 1 (resulting in 1 ETH/second per ETH staked)

### Security Features

- **Input Validation**: All user inputs are validated
- **Reentrancy Protection**: Built-in protection against reentrancy attacks
- **Overflow Protection**: Solidity's built-in overflow checks
- **Access Control**: Only authorized contracts can mint tokens

### Gas Optimization

- **Efficient Storage**: Minimal storage reads/writes
- **Batch Operations**: Multiple operations in single transactions
- **Event Logging**: Minimal event emissions for gas savings

## 📊 Contract Interactions

### User Flow

1. **Connect Wallet**: User connects their Ethereum wallet
2. **Stake ETH**: Send ETH to `stake()` function
3. **Earn Rewards**: Rewards accumulate automatically over time
4. **Claim Rewards**: Call `claimRewards()` to receive NyxETH tokens
5. **Unstake**: Call `unstake(amount)` to withdraw ETH

### Contract Addresses

The deployment script uses `computeCreateAddress` to determine contract addresses before deployment, ensuring proper contract interaction setup.

## 🔍 Code Quality

- **Foundry Framework**: Modern, fast, and secure development environment
- **OpenZeppelin Contracts**: Industry-standard secure implementations
- **Comprehensive Testing**: Full test coverage with edge cases
- **Code Review**: All code reviewed for security and performance

## 🚨 Important Notes

- **Test Implementation**: This is a test deployment on Sepolia testnet
- **Economic Model**: Reward rates are designed for testing, not production
- **Security**: While tested, contracts should undergo formal security audits before mainnet deployment
- **Gas Costs**: Users pay gas fees for all transactions

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Write tests for new functionality
4. Run `forge test` to ensure all tests pass
5. Submit pull request with detailed description

## 📄 License

MIT License - see LICENSE file for details