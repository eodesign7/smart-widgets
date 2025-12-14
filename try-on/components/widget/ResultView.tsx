"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "./ShareButtons";

type ResultViewProps = {
  resultImage: string;
  productName: string;
  onDownload: () => void;
  onShare: (platform: string) => void;
  couponCode?: string;
  enableShare?: boolean;
  enableCoupon?: boolean;
};

export function ResultView({
  resultImage,
  productName,
  onDownload,
  onShare,
  couponCode,
  enableShare = true,
  enableCoupon = true,
}: ResultViewProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resultImage;
    link.download = `try-on-${productName
      .toLowerCase()
      .replace(/\s+/g, "-")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Váš try-on výsledok</CardTitle>
          <CardDescription>
            {productName} vyzerá skvelo! Stiahnite si obrázok alebo zdieľajte na
            sociálnych sieťach.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted">
            <img
              src={resultImage}
              alt={`Try-on ${productName}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Button onClick={handleDownload} className="w-full">
              {downloaded ? "✓ Stiahnuté" : "⬇ Stiahnuť obrázok"}
            </Button>
            {enableShare && (
              <ShareButtons
                onShare={onShare}
                productName={productName}
                resultImage={resultImage}
              />
            )}
          </div>
          {enableCoupon && couponCode && (
            <div className="rounded-lg border border-primary bg-primary/10 p-4">
              <p className="mb-2 text-sm font-medium">Váš coupon kód:</p>
              <Badge variant="default" className="text-lg">
                {couponCode}
              </Badge>
              <p className="mt-2 text-xs text-muted-foreground">
                Použite tento kód pri pokladni pre zľavu
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
