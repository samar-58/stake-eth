"use client";
import Image from "next/image";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import nyxLogo from "@/assets/nyx_logo.png";

import { PrimaryButton } from "@/components/ui/PrimaryButton";

export default function Navbar() {
    const { address, isConnected } = useAccount();
    const { connect, connectors } = useConnect();
    const { disconnect } = useDisconnect();

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)} `;
    };

    return (
        <div className="flex justify-between bg-background/50 backdrop-blur-md text-foreground items-center px-6 py-4 fixed top-0 left-0 right-0 z-50 border-b border-white/5">
            <div className="flex gap-3 items-center">
                <div className="relative">
                    <div className="absolute inset-0 bg-brand-start blur-lg opacity-40 rounded-full" />
                    <Image src={nyxLogo} alt="Nyx Stake" className="relative rounded-full ring-2 ring-white/10" width={40} height={40} />
                </div>
                <span className="font-semibold text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">Nyx Stake</span>
            </div>
            <div>
                {isConnected ? (
                    <button
                        onClick={() => disconnect()}
                        className="group relative overflow-hidden rounded-xl bg-surface border border-white/10 px-4 py-2 text-sm font-mono text-muted transition-all hover:border-brand-start/50 hover:text-foreground hover:shadow-[0_0_15px_-5px_var(--color-brand-start)]"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            {formatAddress(address!)}
                        </span>
                    </button>
                ) : (
                    <PrimaryButton
                        onClick={() => connect({ connector: connectors[0] })}
                        className="py-2 px-5 text-sm"
                    >
                        Connect Wallet
                    </PrimaryButton>
                )}
            </div>
        </div>
    );
}