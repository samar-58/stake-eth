'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface StakingStats {
  totalStaked: string;
  yourStake: string;
  yourRewards: string;
  balance: string;
}

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [stakingStats, setStakingStats] = useState<StakingStats>({
    totalStaked: '0.00',
    yourStake: '0.00',
    yourRewards: '0.00',
    balance: '0.00'
  });
  const [stakeAmount, setStakeAmount] = useState('');
  const [unstakeAmount, setUnstakeAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState('');

  // Mock implementation for demo purposes
  const connectWallet = async () => {
    setLoading(true);
    setTxStatus('Connecting wallet...');
    
    try {
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWalletConnected(true);
      setWalletAddress('0x1234...5678');
      setTxStatus('Wallet connected successfully!');
      
      // Simulate loading stats
      setTimeout(() => {
        setStakingStats({
          totalStaked: '150.50',
          yourStake: '10.25',
          yourRewards: '45.80',
          balance: '25.50'
        });
        setTxStatus('');
      }, 500);
    } catch (error) {
      setTxStatus('Failed to connect wallet');
    } finally {
      setLoading(false);
    }
  };

  const handleStake = async () => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      setTxStatus('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setTxStatus('Processing stake...');

    try {
      // Simulate staking transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStakingStats(prev => ({
        ...prev,
        yourStake: (parseFloat(prev.yourStake) + parseFloat(stakeAmount)).toString(),
        balance: (parseFloat(prev.balance) - parseFloat(stakeAmount)).toString()
      }));
      
      setTxStatus('Stake successful!');
      setStakeAmount('');
    } catch (error) {
      setTxStatus('Stake failed');
    } finally {
      setLoading(false);
    }
  };

  const handleUnstake = async () => {
    if (!unstakeAmount || parseFloat(unstakeAmount) <= 0) {
      setTxStatus('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setTxStatus('Processing unstake...');

    try {
      // Simulate unstaking transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStakingStats(prev => ({
        ...prev,
        yourStake: (parseFloat(prev.yourStake) - parseFloat(unstakeAmount)).toString(),
        balance: (parseFloat(prev.balance) + parseFloat(unstakeAmount)).toString()
      }));
      
      setTxStatus('Unstake successful!');
      setUnstakeAmount('');
    } catch (error) {
      setTxStatus('Unstake failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimRewards = async () => {
    setLoading(true);
    setTxStatus('Claiming rewards...');

    try {
      // Simulate claiming rewards
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStakingStats(prev => ({
        ...prev,
        yourRewards: '0.00',
        balance: (parseFloat(prev.balance) + parseFloat(prev.yourRewards)).toString()
      }));
      
      setTxStatus('Rewards claimed!');
    } catch (error) {
      setTxStatus('Claim failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Nyx Stake
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">ETH Staking Protocol</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {walletConnected ? (
                <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">{walletAddress}</span>
                </div>
              ) : (
                <button
                  onClick={connectWallet}
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && txStatus.includes('Connecting') ? 'Connecting...' : 'Connect Wallet'}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
            Stake ETH, Earn
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> NyxETH</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Experience the future of decentralized staking with competitive rewards and seamless user experience. 
            Stake your ETH and watch your rewards grow in real-time.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            title="Total Staked"
            value={`${stakingStats.totalStaked} ETH`}
            icon="🏦"
            change="+12.5%"
          />
          <StatCard
            title="Your Stake"
            value={`${stakingStats.yourStake} ETH`}
            icon="🔒"
            change="+5.2%"
          />
          <StatCard
            title="Your Rewards"
            value={`${stakingStats.yourRewards} NyxETH`}
            icon="🎁"
            change="+8.7%"
          />
          <StatCard
            title="Wallet Balance"
            value={`${stakingStats.balance} ETH`}
            icon="💰"
            change="+2.1%"
          />
        </div>

        {/* Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Staking Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Stake ETH</h3>
              <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Live</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Amount to Stake
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  />
                  <button
                    onClick={() => setStakeAmount(stakingStats.balance)}
                    className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Max
                  </button>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleStake}
                  disabled={loading || !walletConnected}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && txStatus.includes('Stake') ? 'Processing...' : 'Stake ETH'}
                </button>
              </div>

              {walletConnected && (
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Available: {stakingStats.balance} ETH
                </div>
              )}
            </div>
          </div>

          {/* Unstake & Claim Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Manage Stake</h3>
              <div className="text-sm text-slate-500 dark:text-slate-400">Flexible unstaking</div>
            </div>

            <div className="space-y-6">
              {/* Unstake Section */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Amount to Unstake
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    value={unstakeAmount}
                    onChange={(e) => setUnstakeAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                  />
                  <button
                    onClick={() => setUnstakeAmount(stakingStats.yourStake)}
                    className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Max
                  </button>
                </div>
                <button
                  onClick={handleUnstake}
                  disabled={loading || !walletConnected}
                  className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && txStatus.includes('Unstake') ? 'Processing...' : 'Unstake ETH'}
                </button>
              </div>

              {/* Claim Rewards Section */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Pending Rewards</span>
                  <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {stakingStats.yourRewards} NyxETH
                  </span>
                </div>
                <button
                  onClick={handleClaimRewards}
                  disabled={loading || !walletConnected || parseFloat(stakingStats.yourRewards) === 0}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && txStatus.includes('Claim') ? 'Processing...' : 'Claim Rewards'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-12">
            Why Choose Nyx Stake?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="High Rewards"
              description="Earn competitive rewards with our optimized staking mechanism"
              icon="🚀"
            />
            <FeatureCard
              title="Flexible Staking"
              description="Stake and unstake anytime without lock-up periods"
              icon="🔄"
            />
            <FeatureCard
              title="Secure & Audited"
              description="Built with industry-standard security practices"
              icon="🔒"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600 dark:text-slate-400">
            <p>⚠️ This is a test implementation on Sepolia testnet. For testing purposes only.</p>
          </div>
        </div>
      </footer>

      {/* Transaction Status Modal */}
      {txStatus && (
        <div className="fixed bottom-6 right-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-4 flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${loading ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`}></div>
          <span className="text-sm font-medium text-slate-900 dark:text-white">{txStatus}</span>
          <button
            onClick={() => setTxStatus('')}
            className="ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, change }: { title: string; value: string; icon: string; change: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-green-600 font-medium">{change}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">24h</span>
      </div>
    </div>
  );
}

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="text-3xl mb-4">{icon}</div>
      <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h4>
      <p className="text-slate-600 dark:text-slate-400">{description}</p>
    </div>
  );
}