"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { TryOnMetrics } from "@/types";

type ReportsChartProps = {
  metrics: TryOnMetrics;
};

export function ReportsChart({ metrics }: ReportsChartProps) {
  // Pripravenie dát pre grafy
  const dailyData = metrics.tryOnsPerDay.map((count, index) => ({
    day: `Deň ${index + 1}`,
    tryOns: count,
  }));

  const topProductsData = metrics.topProducts.slice(0, 5).map((product) => ({
    name: product.productName,
    tryOns: product.tryOnCount,
  }));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Try-Ons v čase</CardTitle>
          <CardDescription>Počet try-ons za posledných 7 dní</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="tryOns"
                stroke="#8884d8"
                name="Try-Ons"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top produkty</CardTitle>
          <CardDescription>Produkty s najvyšším počtom try-ons</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProductsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="tryOns" fill="#8884d8" name="Try-Ons" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
