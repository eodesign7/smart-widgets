"use client";

import { useEffect, useState } from "react";
import { DashboardCards } from "@/components/admin/DashboardCards";
import { ReportsChart } from "@/components/admin/ReportsChart";
import type { TryOnMetrics } from "@/types";

// Mock data - neskôr nahradíme reálnymi dátami z Convex
const mockMetrics: TryOnMetrics = {
  totalTryOns: 1247,
  totalShares: 374,
  shareRate: 30.0,
  couponRedemptionRate: 25.5,
  tryOnsPerDay: [120, 145, 132, 158, 167, 189, 201],
  topProducts: [
    { productId: "1", productName: "Biela Košeľa", tryOnCount: 342 },
    { productId: "2", productName: "Čierne Džínsy", tryOnCount: 298 },
    { productId: "3", productName: "Modrá Bunda", tryOnCount: 267 },
  ],
};

export default function DashboardPage() {
  const [metrics] = useState<TryOnMetrics>(mockMetrics);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Načítanie skutočných dát z Convex
    // const loadMetrics = async () => {
    //   const data = await getTryOnMetrics(shopId);
    //   setMetrics(data);
    //   setIsLoading(false);
    // };
    // loadMetrics();

    // Pre teraz použijeme mock data
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Načítavam dáta...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Prehľad vašich try-on metrík a aktivít
        </p>
      </div>
      <DashboardCards metrics={metrics} />
      <ReportsChart metrics={metrics} />
    </div>
  );
}
