# Nyx Stake - ETH Staking Protocol

A monorepo containing the smart contracts and frontend client for the Nyx ETH staking protocol.

## 📁 Project Structure

```
stake-eth/
├── nyx-contracts/    # Smart contracts (Foundry)
│   ├── src/          # Contract source files
│   ├── test/         # Test files
│   ├── script/       # Deployment scripts
│   └── ...
│
└── nyx-client/       # Frontend client (Next.js)
    ├── app/          # Next.js app directory
    └── ...
```

## 🚀 Quick Start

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

## 📦 Components

### nyx-contracts
Smart contracts for the ETH staking protocol built with Foundry. See [nyx-contracts/README.md](./nyx-contracts/README.md) for detailed documentation.

### nyx-client
Next.js frontend application for interacting with the staking protocol. Built with React, TypeScript, and Tailwind CSS.

## 🔗 Deployed Contracts (Sepolia Testnet)

- **nyxStake:** [`0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22`](https://sepolia.etherscan.io/address/0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22)
- **NyxETH Token:** [`0x6bedbf75b057bb866d869845bbd90304be89f674`](https://sepolia.etherscan.io/address/0x6bedbf75b057bb866d869845bbd90304be89f674)

## 📄 License

MIT

