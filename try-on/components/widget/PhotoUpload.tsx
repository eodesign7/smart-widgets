"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateImageFile, createImageUrl } from "@/lib/utils";

type PhotoUploadProps = {
  onPhotoSelected: (photoUrl: string) => void;
  onError?: (error: string) => void;
};

export function PhotoUpload({ onPhotoSelected, onError }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      onError?.(validation.error || "Neplatný súbor");
      return;
    }

    setIsLoading(true);
    try {
      const imageUrl = await createImageUrl(file);
      setPreview(imageUrl);
      onPhotoSelected(imageUrl);
    } catch (error) {
      onError?.(
        error instanceof Error ? error.message : "Nepodarilo sa načítať obrázok"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleCameraClick = () => {
    cameraInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="flex-1"
        >
          📁 Nahrať fotku
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCameraClick}
          disabled={isLoading}
          className="flex-1"
        >
          📷 Fotografovať
        </Button>
      </div>
      <Input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileInputChange}
        className="hidden"
      />
      <Input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileInputChange}
        className="hidden"
      />
      {preview && (
        <div className="mt-4">
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-64 rounded-lg object-contain"
          />
        </div>
      )}
      {isLoading && (
        <p className="text-center text-sm text-muted-foreground">
          Načítavam obrázok...
        </p>
      )}
    </div>
  );
}
