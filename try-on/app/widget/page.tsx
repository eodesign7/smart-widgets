"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TryOnModal } from "@/components/widget/TryOnModal";
import type { WidgetConfig } from "@/types";

export default function WidgetPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");
  const [config, setConfig] = useState<WidgetConfig | null>(null);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (productId) {
      fetch(`/api/widget?productId=${productId}`)
        .then((res) => res.json())
        .then((data) => setConfig(data))
        .catch((error) => {
          console.error("Error loading widget config:", error);
        });
    }
  }, [productId]);

  // handleClose sa používa v TryOnModal cez onOpenChange
  // const handleClose = () => {
  //   setIsOpen(false);
  //   if (window.parent) {
  //     window.parent.postMessage("close-try-on-modal", "*");
  //   }
  // };

  if (!config || !productId) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Načítavam widget...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <TryOnModal
        open={isOpen}
        onOpenChange={setIsOpen}
        productId={productId}
        productName={config.productName}
        productImage={config.productImage}
        enableShare={config.enableShare}
        enableCoupon={config.enableCoupon}
      />
    </div>
  );
}
