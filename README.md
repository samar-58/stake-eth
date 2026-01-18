# Nyx Stake - ETH Staking Protocol

A modern, comprehensive ETH staking protocol built on Ethereum. Stake ETH and earn NyxETH rewards with a user-friendly interface.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- Foundry (for contract development)
- MetaMask or compatible wallet

### Smart Contracts (`nyx-contracts`)

```bash
cd nyx-contracts

# Install dependencies
npm install

# Build contracts
forge build

# Run tests
forge test

# Deploy to Sepolia
source .env
forge script script/nyxStake.s.sol:CounterScript \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast --verify
```

### Frontend Client (`nyx-client`)

```bash
cd nyx-client

# Install dependencies
bun install

# Run development server
bun dev

# Build for production
bun run build
```

## 💰 Staking Features

- **Stake ETH**: Deposit ETH to start earning rewards
- **Earn Rewards**: Receive NyxETH tokens as staking rewards
- **Flexible Unstaking**: Withdraw your ETH anytime
- **Real-time Rewards**: View accumulated rewards in real-time
- **Multi-user Support**: Multiple users can stake simultaneously

## 📊 Protocol Details

- **Reward Rate**: 1 ETH per second per staked ETH
- **Token**: NyxETH (ERC20 rewards token)
- **Network**: Ethereum Sepolia (Testnet)
- **Contracts**: 
  - [nyxStake](https://sepolia.etherscan.io/address/0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22)
  - [NyxETH Token](https://sepolia.etherscan.io/address/0x6bedbf75b057bb866d869845bbd90304be89f674)

## 🏗️ Architecture

### Smart Contracts
- **nyxStake.sol**: Main staking contract with reward logic
- **nyxETH.sol**: ERC20 token for distributing rewards
- **Comprehensive Testing**: 40+ test cases covering all scenarios

### Frontend
- **Next.js 16**: Modern React framework
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Ethers.js**: Ethereum blockchain interaction

## 🔧 Development

### Contract Development
- Built with Foundry framework
- OpenZeppelin contracts for security
- Comprehensive test suite with Foundry

### Frontend Development
- Next.js App Router
- TypeScript for type safety
- Modern React patterns
- Responsive design with Tailwind CSS

## 📁 Project Structure

```
stake-eth/
├── nyx-contracts/    # Smart contracts (Foundry)
│   ├── src/          # Contract source files
│   │   ├── nyxStake.sol    # Main staking contract
│   │   └── nyxETH.sol      # ERC20 rewards token
│   ├── test/         # Comprehensive test suite
│   ├── script/       # Deployment scripts
│   └── foundry.toml  # Foundry configuration
│
└── nyx-client/       # Frontend client (Next.js)
    ├── app/          # Next.js app directory
    │   ├── layout.tsx    # Main layout
    │   ├── page.tsx      # Landing page
    │   └── globals.css   # Global styles
    ├── public/       # Static assets
    └── package.json  # Frontend dependencies
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `forge test` (contracts) or `bun run lint` (frontend)
5. Submit a pull request

## 📄 License

MIT License

## 🚨 Disclaimer

This is a test implementation on Sepolia testnet. The reward rates are designed for testing purposes and are not economically sustainable for production use. Always do your own research before interacting with any blockchain protocol.