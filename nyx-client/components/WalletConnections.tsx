"use client";
import { useEffect, useState } from "react";
import { useConnect, useAccount, useDisconnect } from "wagmi";
import { disconnect } from "wagmi/actions";

export default function WalletConnections() {
  const [mounted, setMounted] = useState(false);
  const { disconnect } = useDisconnect();
  const { connectors, connect } = useConnect();
  const { address, isConnected, connector } = useAccount();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      {connectors.map((c) => {
        const active = connector?.uid === c.uid;

        return (
          <button
            key={c.uid}
            onClick={() => isConnected ? disconnect() : connect({ connector: c })}
            className={`m-2 px-4 py-2 rounded text-white ${
              active ? "bg-red-600" : "bg-blue-500"
            }`}
          >
            {active && isConnected ? address : c.name}
          </button>
        );
      })}
    </>
  );
}
