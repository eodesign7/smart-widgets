import { experimental_generateImage as generateImage } from "ai";
import { aiGateway, tryOnModel } from "./config";

export type GenerateTryOnParams = {
  userPhoto: string; // Base64 alebo URL
  productImage: string; // Base64 alebo URL
  productName: string;
};

export type GenerateTryOnResult = {
  image: string; // Base64 alebo URL
  revisedPrompt?: string;
};

export async function generateTryOn(
  params: GenerateTryOnParams,
): Promise<GenerateTryOnResult> {
  try {
    // Vytvoríme prompt pre try-on generáciu
    const prompt = `A professional fashion try-on image showing a person wearing ${params.productName}. The person should be clearly visible wearing the product. High quality, realistic, fashion photography style.`;

    // Pre try-on potrebujeme špeciálny model, ktorý podporuje image-to-image
    // Pre MVP použijeme základný image generation model cez gateway
    // V produkcii by sme použili špecializovaný try-on model
    // Poznámka: AI Gateway môže mať iný formát pre image modely
    const result = await generateImage({
      model: aiGateway(tryOnModel) as any, // Gateway model wrapper
      prompt,
      // Pre try-on by sme potrebovali image-to-image, čo nie všetky modely podporujú
      // Pre MVP použijeme text-to-image a neskôr optimalizujeme
    });

    return {
      image: result.image,
      revisedPrompt: result.providerMetadata?.revisedPrompt,
    };
  } catch (error) {
    console.error("Error generating try-on:", error);
    throw new Error(
      error instanceof Error
        ? error.message
        : "Nepodarilo sa vygenerovať try-on obrázok",
    );
  }
}
