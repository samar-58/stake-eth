"use client";
import Navbar from "@/components/Navbar";
import StakingDashboard from "@/components/StakingDashboard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <main className="pt-20 pb-8 px-4">
        <div className="max-w-lg mx-auto text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Stake ETH, Earn NYX</h1>
          <p className="text-gray-400">Stake your ETH and earn nyxETH rewards over time</p>
        </div>
        <StakingDashboard />
      </main>
    </div>
  );
}
