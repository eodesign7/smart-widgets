import { type NextRequest, NextResponse } from "next/server";
import { generateTryOn } from "@/lib/ai/generateTryOn";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userPhoto, productImage, productName } = body;

    if (!userPhoto || !productImage || !productName) {
      return NextResponse.json(
        { error: "Chýbajú povinné parametre" },
        { status: 400 },
      );
    }

    // TODO: Validácia kreditu (keď bude Convex ready)
    // const hasCredit = await checkShopCredit(shopId, 0.25);
    // if (!hasCredit) {
    //   return NextResponse.json(
    //     { error: "Nedostatok kreditu" },
    //     { status: 402 },
    //   );
    // }

    // Generovanie try-on obrázka
    const result = await generateTryOn({
      userPhoto,
      productImage,
      productName,
    });

    // TODO: Uloženie do DB (keď bude Convex ready)
    // const tryOn = await saveTryOn({
    //   productId,
    //   shopId,
    //   userPhoto,
    //   resultImage: result.image,
    // });

    // TODO: Odpočítanie kreditu (keď bude Convex ready)
    // await deductCredit(shopId, 0.25);

    return NextResponse.json({
      success: true,
      image: result.image,
      tryOnId: `mock-${Date.now()}`, // Mock ID, neskôr z DB
    });
  } catch (error) {
    console.error("Error in try-on generation:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Nepodarilo sa vygenerovať try-on",
      },
      { status: 500 },
    );
  }
}
