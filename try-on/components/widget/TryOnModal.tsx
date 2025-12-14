"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PhotoUpload } from "./PhotoUpload";
import { ResultView } from "./ResultView";
import { Progress } from "@/components/ui/progress";

type TryOnModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productId: string;
  productName: string;
  productImage: string;
  enableShare?: boolean;
  enableCoupon?: boolean;
};

type Step = "upload" | "generating" | "result";

export function TryOnModal({
  open,
  onOpenChange,
  productId,
  productName,
  productImage,
  enableShare = true,
  enableCoupon = true,
}: TryOnModalProps) {
  const [step, setStep] = useState<Step>("upload");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handlePhotoSelected = async (photoUrl: string) => {
    setUserPhoto(photoUrl);
    setError(null);
    setStep("generating");
    setProgress(0);

    try {
      // Simulácia progressu
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      // Volanie API pre generovanie try-on
      const response = await fetch("/api/try-on", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userPhoto: photoUrl,
          productImage,
          productName,
          productId,
          shopId: "demo-shop", // Mock shop ID
        }),
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Nepodarilo sa vygenerovať try-on");
      }

      const data = await response.json();
      setResultImage(data.image);
      setStep("result");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Nepodarilo sa vygenerovať try-on"
      );
      setStep("upload");
    }
  };

  const handleShare = async (platform: string) => {
    if (!resultImage) return;

    try {
      const response = await fetch("/api/share", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tryOnId: `mock-${Date.now()}`,
          platform,
          productId,
          shopId: "demo-shop",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.couponCode && enableCoupon) {
          setCouponCode(data.couponCode);
        }
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const handleDownload = () => {
    // Download je implementovaný v ResultView
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state po zatvorení
    setTimeout(() => {
      setStep("upload");
      setUserPhoto(null);
      setResultImage(null);
      setCouponCode(null);
      setError(null);
      setProgress(0);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Skúsiť {productName} na sebe</DialogTitle>
          <DialogDescription>
            Nahrajte svoju fotku a my vám vygenerujeme, ako by ste vyzerali v
            tomto produkte
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {step === "upload" && (
            <div className="space-y-4">
              <PhotoUpload
                onPhotoSelected={handlePhotoSelected}
                onError={setError}
              />
              {error && (
                <div className="rounded-lg border border-destructive bg-destructive/10 p-4 text-sm text-destructive">
                  {error}
                </div>
              )}
            </div>
          )}

          {step === "generating" && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="mb-4 text-lg font-medium">
                  Generujeme váš try-on obrázok...
                </p>
                <Progress value={progress} className="w-full" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {progress}% dokončené
                </p>
              </div>
            </div>
          )}

          {step === "result" && resultImage && (
            <ResultView
              resultImage={resultImage}
              productName={productName}
              onDownload={handleDownload}
              onShare={handleShare}
              couponCode={couponCode || undefined}
              enableShare={enableShare}
              enableCoupon={enableCoupon}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
