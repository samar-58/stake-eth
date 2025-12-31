"use client";
import { useState, useEffect } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { NYX_STAKE_ADDRESS, NYX_STAKE_ABI, NYX_ETH_ADDRESS, NYX_ETH_ABI } from "@/abi/contracts";

export default function StakingDashboard() {
    const [stakeAmount, setStakeAmount] = useState("");
    const [unstakeAmount, setUnstakeAmount] = useState("");
    const [mounted, setMounted] = useState(false);

    const { address, isConnected } = useAccount();
    const { writeContract, data: hash, isPending, error } = useWriteContract();

    // Wait for transaction confirmation
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

    // Read total staked in contract
    const { data: totalStake, refetch: refetchTotal } = useReadContract({
        address: NYX_STAKE_ADDRESS,
        abi: NYX_STAKE_ABI,
        functionName: "totalStake",
    });

    // Read user's staked amount
    const { data: userStake, refetch: refetchUserStake } = useReadContract({
        address: NYX_STAKE_ADDRESS,
        abi: NYX_STAKE_ABI,
        functionName: "stakesOf",
        args: address ? [address] : undefined,
    });

    // Read user's rewards
    const { data: rewards, refetch: refetchRewards } = useReadContract({
        address: NYX_STAKE_ADDRESS,
        abi: NYX_STAKE_ABI,
        functionName: "getRewards",
        account: address,
    });

    // Read user's nyxETH balance
    const { data: nyxBalance, refetch: refetchNyxBalance } = useReadContract({
        address: NYX_ETH_ADDRESS,
        abi: NYX_ETH_ABI,
        functionName: "balanceOf",
        args: address ? [address] : undefined,
    });

    useEffect(() => setMounted(true), []);

    // Refetch data when transaction succeeds
    useEffect(() => {
        if (isSuccess) {
            refetchTotal();
            refetchUserStake();
            refetchRewards();
            refetchNyxBalance();
            setStakeAmount("");
            setUnstakeAmount("");
        }
    }, [isSuccess]);

    useEffect(() => {
        if (!isConnected) return;
        const interval = setInterval(() => {
            refetchRewards();
            console.log("refetching");

        }, 5000);
        return () => clearInterval(interval);

    }, [isConnected, refetchRewards]);

    if (!mounted) return null;

    const handleStake = () => {
        if (!stakeAmount || parseFloat(stakeAmount) <= 0) return;
        writeContract({
            address: NYX_STAKE_ADDRESS,
            abi: NYX_STAKE_ABI,
            functionName: "stake",
            value: parseEther(stakeAmount),
        });
    };

    const handleUnstake = () => {
        if (!unstakeAmount || parseFloat(unstakeAmount) <= 0) return;
        writeContract({
            address: NYX_STAKE_ADDRESS,
            abi: NYX_STAKE_ABI,
            functionName: "unstake",
            args: [parseEther(unstakeAmount)],
        });
    };

    const handleClaimRewards = () => {
        writeContract({
            address: NYX_STAKE_ADDRESS,
            abi: NYX_STAKE_ABI,
            functionName: "claimRewards",
        });
    };

    const formatValue = (value: bigint | undefined) => {
        if (!value) return "0";
        return parseFloat(formatEther(value)).toFixed(6);
    };

    if (!isConnected) {
        return (
            <div className="text-center p-8">
                <p className="text-gray-400">Connect your wallet to start staking</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-lg mx-auto p-6 space-y-6">

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4">
                    <p className="text-gray-400 text-sm">Total Staked</p>
                    <p className="text-white text-xl font-mono">{formatValue(totalStake)} ETH</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                    <p className="text-gray-400 text-sm">Your Stake</p>
                    <p className="text-white text-xl font-mono">{formatValue(userStake)} ETH</p>
                </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-lg p-4">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-gray-300 text-sm">Pending Rewards</p>
                        <p className="text-white text-2xl font-mono">{formatValue(rewards)} NYX</p>
                    </div>
                    <button
                        onClick={handleClaimRewards}
                        disabled={isPending || isConfirming || !rewards || rewards === 0n}
                        className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-white font-medium transition-colors"
                    >
                        {isPending || isConfirming ? "..." : "Claim"}
                    </button>
                </div>
                <p className="text-gray-400 text-xs mt-2">NYX Balance: {formatValue(nyxBalance)} NYX</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                <p className="text-white font-medium">Stake ETH</p>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="0.0"
                        value={stakeAmount}
                        onChange={(e) => setStakeAmount(e.target.value)}
                        className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={handleStake}
                        disabled={isPending || isConfirming || !stakeAmount}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-6 py-2 rounded-lg text-white font-medium transition-colors"
                    >
                        {isPending || isConfirming ? "..." : "Stake"}
                    </button>
                </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                <p className="text-white font-medium">Unstake ETH</p>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="0.0"
                        value={unstakeAmount}
                        onChange={(e) => setUnstakeAmount(e.target.value)}
                        className="flex-1 bg-gray-700 text-white px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        onClick={handleUnstake}
                        disabled={isPending || isConfirming || !unstakeAmount}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-6 py-2 rounded-lg text-white font-medium transition-colors"
                    >
                        {isPending || isConfirming ? "..." : "Unstake"}
                    </button>
                </div>
                <button
                    onClick={() => setUnstakeAmount(formatEther(userStake || 0n))}
                    className="text-gray-400 hover:text-white text-sm"
                >
                    Max: {formatValue(userStake)} ETH
                </button>
            </div>

            {(isPending || isConfirming) && (
                <div className="text-center text-yellow-400 text-sm">
                    {isPending ? "Confirm in wallet..." : "Confirming transaction..."}
                </div>
            )}
            {isSuccess && hash && (
                <div className="bg-gray-800 rounded-lg p-4 text-center space-y-2">
                    <p className="text-green-400 text-sm">✓ Transaction confirmed!</p>
                    <a
                        href={`https://sepolia.etherscan.io/tx/${hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 text-xs font-mono break-all underline"
                    >
                        {hash}
                    </a>
                </div>
            )}
            {error && (
                <div className="text-center text-red-400 text-sm">
                    Error: {error.message.slice(0, 50)}...
                </div>
            )}
        </div>
    );
}
