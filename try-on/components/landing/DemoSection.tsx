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

export function DemoSection() {
  const [selectedProduct, setSelectedProduct] = useState<DemoProduct | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTryOn = (product: DemoProduct) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section id="demo" className="py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Vyskúšajte si to
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Kliknite na "Skúsiť na sebe" a vyskúšajte widget na živom príklade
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
    </section>
  );
}
