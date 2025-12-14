import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Skúste si oblečenie
          <span className="block text-primary">virtuálne</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
          AI-powered try-on widget pre fashion e-shopy. Zákazníci si môžu
          vyskúšať váš produkt virtuálne a zdieľať ho – platíte len za
          generované skúsenosti a micro-marketing.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg" className="text-lg">
            <Link href="/demo">Vyskúšať demo</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg">
            <Link href="#pricing">Zistiť viac</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
