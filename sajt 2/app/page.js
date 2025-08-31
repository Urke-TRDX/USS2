"use client";

import { useState } from "react";
import { WagmiProvider, createConfig, http, useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { mainnet } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const config = createConfig({
  chains: [mainnet],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
  },
});

function WalletButton() {
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { address, isConnected } = useAccount();

  return (
    <div className="mt-6">
      {isConnected ? (
        <div className="flex flex-col items-center gap-2">
          <p className="text-green-400 font-mono">Connected: {address.slice(0, 6)}...{address.slice(-4)}</p>
          <button
            onClick={() => disconnect()}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 transition"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={() => connect({ connector: injected() })}
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <main className="flex flex-col items-center justify-center min-h-screen text-center">
          <h1 className="text-5xl font-bold mb-4">USS Token</h1>
          <p className="text-lg max-w-2xl">
            USS is the next-generation ecosystem for traders, combining automation, AI, and Web3.
          </p>
          <WalletButton />
        </main>
      </QueryClientProvider>
    </WagmiProvider>
  );
}