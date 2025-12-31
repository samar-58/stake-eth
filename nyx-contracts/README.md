# nyxStake - ETH Staking Protocol

A decentralized staking protocol built on Ethereum that allows users to stake ETH and earn NyxETH (NYX) rewards over time.

## 🚀 Deployed Contracts (Sepolia Testnet)

- **nyxStake:** [`0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22`](https://sepolia.etherscan.io/address/0xc1b11A16DcdBCaB3F13EE37f41e85B7fF5800a22)
- **NyxETH Token:** [`0x6bedbf75b057bb866d869845bbd90304be89f674`](https://sepolia.etherscan.io/address/0x6bedbf75b057bb866d869845bbd90304be89f674)

## ✨ Features

- **Stake ETH** - Deposit any amount of ETH to start earning rewards
- **Earn Rewards** - Accumulate NyxETH tokens based on staking duration
- **Unstake Anytime** - No lock-up period, withdraw whenever you want
- **Claim Rewards** - Collect your earned NyxETH tokens at any time

## 🛠️ Built With

- [Solidity](https://soliditylang.org/) - Smart contract language
- [Foundry](https://book.getfoundry.sh/) - Development framework
- [OpenZeppelin](https://openzeppelin.com/) - Security libraries

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/samar-58/stake-eth.git
cd stake-eth

# Install dependencies
npm install
```
## 🔨 Development

```bash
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

## 📄 License

MIT
