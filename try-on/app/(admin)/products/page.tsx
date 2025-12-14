"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductList } from "@/components/admin/ProductList";
import type { Product } from "@/types";

// Mock data - neskôr nahradíme reálnymi dátami z Convex
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Biela Košeľa",
    image: "/placeholder-product.jpg",
    price: 49.99,
    active: true,
    shopId: "demo-shop",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "2",
    name: "Čierne Džínsy",
    image: "/placeholder-product.jpg",
    price: 79.99,
    active: true,
    shopId: "demo-shop",
    createdAt: new Date("2024-01-16"),
    updatedAt: new Date("2024-01-21"),
  },
  {
    id: "3",
    name: "Modrá Bunda",
    image: "/placeholder-product.jpg",
    price: 129.99,
    active: false,
    shopId: "demo-shop",
    createdAt: new Date("2024-01-17"),
    updatedAt: new Date("2024-01-22"),
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: Načítanie skutočných dát z Convex
    // const loadProducts = async () => {
    //   const data = await getProducts(shopId);
    //   setProducts(data);
    //   setIsLoading(false);
    // };
    // loadProducts();

    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const handleToggleActive = async (productId: string, active: boolean) => {
    // TODO: Update v Convex
    // await updateProduct(productId, { active });

    // Mock update
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, active } : p))
    );
  };

  const handleEdit = (product: Product) => {
    // TODO: Otvorenie edit modalu
    console.log("Edit product:", product);
  };

  const handleAddProduct = () => {
    // TODO: Otvorenie add product modalu
    console.log("Add product");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Načítavam produkty...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Produkty</h1>
          <p className="text-muted-foreground">
            Spravujte svoje produkty a aktivujte Try-On widget
          </p>
        </div>
        <Button onClick={handleAddProduct}>Pridať produkt</Button>
      </div>
      <ProductList
        products={products}
        onToggleActive={handleToggleActive}
        onEdit={handleEdit}
      />
    </div>
  );
}
