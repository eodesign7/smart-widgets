import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Try-On Private",
    price: 0.25,
    description: "Zákazník si vyskúša produkt, ale nezdieľa",
    features: [
      "AI generovanie try-on",
      "Download obrázka",
      "Súkromné použitie",
    ],
  },
  {
    name: "Try-On + Share",
    price: 0.75,
    description: "Zákazník vyskúša a zdieľa na sociálnych sieťach",
    features: [
      "AI generovanie try-on",
      "Social share",
      "Coupon unlock",
      "UGC marketing",
    ],
    popular: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Jednoduché ceny
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Platíte len za to, čo sa použije. Žiadne skryté poplatky.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "border-primary" : ""}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  {plan.popular && <Badge variant="default">Odporúčané</Badge>}
                </div>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    {formatCurrency(plan.price)}
                  </span>
                  <span className="text-muted-foreground"> / generovanie</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="mb-6 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                >
                  Začať teraz
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            Kreditový systém – dobijete kredit a používate podľa potreby.
            Minimálny vklad: {formatCurrency(25)}
          </p>
        </div>
      </div>
    </section>
  );
}
