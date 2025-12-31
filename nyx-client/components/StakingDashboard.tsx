"use client";
import { useState, useEffect } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { NYX_STAKE_ADDRESS, NYX_STAKE_ABI, NYX_ETH_ADDRESS, NYX_ETH_ABI } from "@/abi/contracts";
import { Card } from "@/components/ui/Card";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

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
        <div className="w-full max-w-lg mx-auto space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                    <p className="text-muted text-sm font-medium">Total Staked</p>
                    <p className="text-foreground text-xl font-mono mt-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                        {formatValue(totalStake)} ETH
                    </p>
                </Card>
                <Card className="p-4">
                    <p className="text-muted text-sm font-medium">Your Stake</p>
                    <p className="text-foreground text-xl font-mono mt-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                        {formatValue(userStake)} ETH
                    </p>
                </Card>
            </div>

            {/* Rewards Card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-start/20 to-brand-end/20 border border-brand-start/30 p-6 backdrop-blur-md">
                <div className="absolute inset-0 bg-brand-start/5 animate-pulse" />
                <div className="relative flex justify-between items-center z-10">
                    <div>
                        <p className="text-brand-end/80 text-sm font-semibold uppercase tracking-wider">Pending Rewards</p>
                        <p className="text-white text-3xl font-mono mt-1 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                            {formatValue(rewards)} <span className="text-sm text-brand-end">NYX</span>
                        </p>
                        <p className="text-muted text-xs mt-2">Balance: {formatValue(nyxBalance)} NYX</p>
                    </div>
                    <PrimaryButton
                        onClick={handleClaimRewards}
                        disabled={isPending || isConfirming || !rewards || rewards === 0n}
                        isLoading={isPending || isConfirming}
                        className="bg-brand-start hover:bg-brand-end shadow-lg"
                    >
                        Claim
                    </PrimaryButton>
                </div>
            </div>

            {/* Stake & Unstake Sections */}
            <Card className="space-y-6">
                {/* Stake */}
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <p className="text-foreground font-medium">Stake ETH</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="relative flex-1 group">
                            <input
                                type="number"
                                placeholder="0.0"
                                value={stakeAmount}
                                onChange={(e) => setStakeAmount(e.target.value)}
                                className="w-full bg-surface/50 border border-white/10 text-foreground px-4 py-3 rounded-xl outline-none focus:border-brand-start/50 focus:ring-1 focus:ring-brand-start/50 transition-all placeholder:text-muted/50 font-mono"
                            />
                            <div className="absolute right-3 top-3 text-muted text-sm font-mono pointer-events-none">ETH</div>
                        </div>
                        <PrimaryButton
                            onClick={handleStake}
                            disabled={isPending || isConfirming || !stakeAmount}
                            isLoading={isPending || isConfirming}
                        >
                            Stake
                        </PrimaryButton>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* Unstake */}
                <div className="space-y-3">
                    <div className="flex justify-between">
                        <p className="text-foreground font-medium">Unstake ETH</p>
                        <button
                            onClick={() => setUnstakeAmount(formatEther(userStake || 0n))}
                            className="text-muted hover:text-white text-xs transition-colors"
                        >
                            Max: {formatValue(userStake)}
                        </button>
                    </div>
                    <div className="flex gap-3">
                        <div className="relative flex-1 group">
                            <input
                                type="number"
                                placeholder="0.0"
                                value={unstakeAmount}
                                onChange={(e) => setUnstakeAmount(e.target.value)}
                                className="w-full bg-surface/50 border border-white/10 text-foreground px-4 py-3 rounded-xl outline-none focus:border-safe/50 focus:ring-1 focus:ring-safe/50 transition-all placeholder:text-muted/50 font-mono"
                            />
                            <div className="absolute right-3 top-3 text-muted text-sm font-mono pointer-events-none">ETH</div>
                        </div>
                        <button
                            onClick={handleUnstake}
                            disabled={isPending || isConfirming || !unstakeAmount}
                            className="relative overflow-hidden rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20 px-6 py-3 font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isPending || isConfirming ? "..." : "Unstake"}
                        </button>
                    </div>
                </div>
            </Card>

            {/* Transaction Status */}
            {(isSuccess && hash) ? (
                <div className="overflow-hidden rounded-xl border border-yield/20 bg-yield/10 p-4 text-center">
                    <p className="text-yield text-sm font-medium flex items-center justify-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yield animate-pulse" />
                        Transaction confirmed!
                    </p>
                    <a
                        href={`https://sepolia.etherscan.io/tx/${hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-yield/80 hover:text-yield text-xs font-mono break-all underline mt-1 block"
                    >
                        View on Etherscan
                    </a>
                </div>
            ) : error ? (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-center text-red-400 text-sm">
                    {error.message.slice(0, 60)}...
                </div>
            ) : (isPending || isConfirming) ? (
                <div className="text-center text-brand-end/80 text-sm animate-pulse">
                    Processing transaction...
                </div>
            ) : null}
        </div>
    );
}
