"use client";

import { Button } from "@/components/ui/button";
import { addWatermark } from "@/lib/utils";

type ShareButtonsProps = {
  onShare: (platform: string) => void;
  productName: string;
  resultImage: string;
};

export function ShareButtons({
  onShare,
  productName,
  resultImage,
}: ShareButtonsProps) {
  const handleShare = async (platform: string) => {
    try {
      // Pridáme watermark pred zdieľaním
      // Watermark sa pridá na serveri pri share, tu len trackujeme
      // const watermarkedImage = await addWatermark(
      //   resultImage,
      //   `Try-On: ${productName}`,
      // );

      if (platform === "copy") {
        // Copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        onShare(platform);
        return;
      }

      // Pre ostatné platformy použijeme share API alebo otvoríme URL
      const shareUrl = window.location.href;
      const shareText = `Skúste si ${productName} virtuálne!`;

      if (platform === "twitter") {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            shareText
          )}&url=${encodeURIComponent(shareUrl)}`,
          "_blank"
        );
      } else if (platform === "facebook") {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            shareUrl
          )}`,
          "_blank"
        );
      } else if (platform === "instagram") {
        // Instagram nepodporuje direct share, takže len otvoríme app
        window.open("https://www.instagram.com/", "_blank");
      }

      onShare(platform);
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Zdieľať na:</p>
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={() => handleShare("twitter")}
          className="w-full"
        >
          🐦 Twitter
        </Button>
        <Button
          variant="outline"
          onClick={() => handleShare("facebook")}
          className="w-full"
        >
          📘 Facebook
        </Button>
        <Button
          variant="outline"
          onClick={() => handleShare("instagram")}
          className="w-full"
        >
          📷 Instagram
        </Button>
        <Button
          variant="outline"
          onClick={() => handleShare("copy")}
          className="w-full"
        >
          🔗 Kopírovať link
        </Button>
      </div>
    </div>
  );
}
