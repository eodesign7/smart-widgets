"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TryOnModal } from "@/components/widget/TryOnModal";

type DemoProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
};

const demoProducts: DemoProduct[] = [
  {
    id: "1",
    name: "Biela Košeľa",
    image: "/placeholder-product.jpg",
    price: 49.99,
  },
  {
    id: "2",
    name: "Čierne Džínsy",
    image: "/placeholder-product.jpg",
    price: 79.99,
  },
  {
    id: "3",
    name: "Modrá Bunda",
    image: "/placeholder-product.jpg",
    price: 129.99,
  },
];

export default function DemoPage() {
  const [selectedProduct, setSelectedProduct] = useState<DemoProduct | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTryOn = (product: DemoProduct) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Demo Try-On Widget
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Vyskúšajte si widget na živom príklade. Kliknite na "Skúsiť na sebe"
            pre každý produkt.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {demoProducts.map((product) => (
            <Card key={product.id}>
              <CardHeader>
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  <span className="text-muted-foreground text-sm">
                    Produkt obrázok
                  </span>
                </div>
                <CardTitle className="mt-4">{product.name}</CardTitle>
                <CardDescription>${product.price.toFixed(2)}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={() => handleTryOn(product)}>
                  Skúsiť na sebe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        {selectedProduct && (
          <TryOnModal
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
            productId={selectedProduct.id}
            productName={selectedProduct.name}
            productImage={selectedProduct.image}
          />
        )}
      </div>
    </main>
  );
}
