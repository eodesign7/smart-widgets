"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ReportsChart } from "@/components/admin/ReportsChart";
import { DashboardCards } from "@/components/admin/DashboardCards";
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
    { productId: "4", productName: "Červená Košeľa", tryOnCount: 189 },
    { productId: "5", productName: "Biele Tenisky", tryOnCount: 151 },
  ],
};

export default function ReportsPage() {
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

    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const handleExport = () => {
    // TODO: Export dát do CSV/Excel
    console.log("Export metrics:", metrics);
    alert("Export funkcia bude implementovaná neskôr");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Načítavam reporty...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reporty</h1>
          <p className="text-muted-foreground">
            Detailné analýzy a metríky vašich try-ons
          </p>
        </div>
        <Button onClick={handleExport} variant="outline">
          Exportovať dáta
        </Button>
      </div>
      <DashboardCards metrics={metrics} />
      <ReportsChart metrics={metrics} />
    </div>
  );
}
