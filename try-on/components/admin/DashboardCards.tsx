import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TryOnMetrics } from "@/types";

type DashboardCardsProps = {
  metrics: TryOnMetrics;
};

export function DashboardCards({ metrics }: DashboardCardsProps) {
  const cards = [
    {
      title: "Celkový počet Try-Ons",
      value: metrics.totalTryOns.toLocaleString(),
      description: "Všetky generované try-ons",
      icon: "✨",
    },
    {
      title: "Share Rate",
      value: `${metrics.shareRate.toFixed(1)}%`,
      description: `${metrics.totalShares} z ${metrics.totalTryOns} zdieľaných`,
      icon: "📱",
    },
    {
      title: "Coupon Redemption",
      value: `${metrics.couponRedemptionRate.toFixed(1)}%`,
      description: "Miera uplatnenia couponov",
      icon: "🎟️",
    },
    {
      title: "Priemerné Try-Ons/deň",
      value:
        metrics.tryOnsPerDay.length > 0
          ? Math.round(
              metrics.tryOnsPerDay.reduce((a, b) => a + b, 0) /
                metrics.tryOnsPerDay.length
            ).toLocaleString()
          : "0",
      description: "Za posledných 7 dní",
      icon: "📊",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <span className="text-2xl">{card.icon}</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <CardDescription className="text-xs">
              {card.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
