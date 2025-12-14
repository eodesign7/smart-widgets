import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    title: "AI Try-On",
    description:
      "Zákazníci si môžu vyskúšať váš produkt na sebe pomocou AI. Stačí nahrať fotku a za pár sekúnd vidia výsledok.",
    icon: "✨",
  },
  {
    title: "Social Share",
    description:
      "Zdieľanie na sociálnych sieťach generuje UGC obsah pre váš brand. Každé zdieľanie je micro-marketing.",
    icon: "📱",
  },
  {
    title: "Coupon System",
    description:
      "Motivujte zákazníkov k zdieľaniu pomocou couponov. Zdieľanie = zľava = viac konverzií.",
    icon: "🎟️",
  },
  {
    title: "Analytics",
    description:
      "Sledujte metríky: počet try-ons, share rate, coupon redemption. Všetko na jednom mieste.",
    icon: "📊",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Prečo Try-On Widget?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Jednoduchý nástroj, ktorý zvyšuje konverziu a generuje UGC obsah
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="mb-2 text-4xl">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
