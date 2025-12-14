"use client";

import { useEffect, useState } from "react";
import { WalletBalance } from "@/components/admin/WalletBalance";
import type { Wallet } from "@/types";

// Mock data - neskôr nahradíme reálnymi dátami z Convex
const mockWallet: Wallet = {
  id: "wallet-1",
  shopId: "demo-shop",
  balance: 125.5,
  currency: "USD",
  transactions: [
    {
      id: "tx-1",
      walletId: "wallet-1",
      type: "credit",
      amount: 100,
      description: "Počiatočný vklad",
      createdAt: new Date("2024-01-01"),
    },
    {
      id: "tx-2",
      walletId: "wallet-1",
      type: "credit",
      amount: 50,
      description: "Dobitie kreditu",
      createdAt: new Date("2024-01-10"),
    },
    {
      id: "tx-3",
      walletId: "wallet-1",
      type: "debit",
      amount: 0.25,
      description: "Try-On generácia - Biela Košeľa",
      tryOnId: "tryon-1",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "tx-4",
      walletId: "wallet-1",
      type: "debit",
      amount: 0.75,
      description: "Try-On + Share - Čierne Džínsy",
      tryOnId: "tryon-2",
      createdAt: new Date("2024-01-16"),
    },
    {
      id: "tx-5",
      walletId: "wallet-1",
      type: "debit",
      amount: 0.25,
      description: "Try-On generácia - Modrá Bunda",
      tryOnId: "tryon-3",
      createdAt: new Date("2024-01-17"),
    },
  ],
  createdAt: new Date("2024-01-01"),
  updatedAt: new Date("2024-01-17"),
};

export default function WalletPage() {
  const [wallet] = useState<Wallet>(mockWallet);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Načítanie skutočných dát z Convex
    // const loadWallet = async () => {
    //   const data = await getWallet(shopId);
    //   setWallet(data);
    //   setIsLoading(false);
    // };
    // loadWallet();

    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const handleRecharge = () => {
    // TODO: Otvorenie recharge modalu/payment flow
    console.log("Recharge wallet");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Načítavam wallet...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Wallet</h1>
        <p className="text-muted-foreground">
          Spravujte svoj kredit a sledujte transakcie
        </p>
      </div>
      <WalletBalance wallet={wallet} onRecharge={handleRecharge} />
    </div>
  );
}
