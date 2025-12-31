"use client";
import Navbar from "@/components/Navbar";
import StakingDashboard from "@/components/StakingDashboard";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background glow effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-start/20 blur-[120px] rounded-full pointer-events-none -z-10 mix-blend-screen" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[400px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <Navbar />
      <main className="pt-28 pb-12 px-4 relative z-10">
        <div className="max-w-lg mx-auto text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-sm">
            Stake ETH, Earn NYX
          </h1>
          <p className="text-muted text-lg font-light leading-relaxed">
            Stake your ETH and watch your rewards grow<br /> in the eternal night.
          </p>
        </div>
        <StakingDashboard />
      </main>
    </div>
  );
}
