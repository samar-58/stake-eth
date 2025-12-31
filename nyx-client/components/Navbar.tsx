"use client";
import Image from "next/image";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import nyxLogo from "@/assets/nyx_logo.png";

export default function Navbar() {
    const { address, isConnected } = useAccount();
    const { connect, connectors } = useConnect();
    const { disconnect } = useDisconnect();

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    };

    return (
        <div className="flex justify-between bg-gray-900 text-white items-center px-6 py-3 fixed top-0 left-0 right-0 z-50 border-b border-gray-700">
            <div className="flex gap-3 items-center">
                <Image src={nyxLogo} alt="Nyx Stake" className="rounded-full" width={40} height={40} />
                <span className="font-semibold text-lg">Nyx Stake</span>
            </div>
            <div>
                {isConnected ? (
                    <button
                        onClick={() => disconnect()}
                        className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-mono text-sm transition-colors"
                    >
                        {formatAddress(address!)}
                    </button>
                ) : (
                    <button
                        onClick={() => connect({ connector: connectors[0] })}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                        Connect Wallet
                    </button>
                )}
            </div>
        </div>
    );
}