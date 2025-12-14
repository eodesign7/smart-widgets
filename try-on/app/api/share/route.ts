import { type NextRequest, NextResponse } from "next/server";
import { generateCouponCode } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tryOnId, platform } = body;

    if (!tryOnId || !platform) {
      return NextResponse.json(
        { error: "Chýbajú povinné parametre" },
        { status: 400 },
      );
    }

    // TODO: Validácia a uloženie share do DB (keď bude Convex ready)
    // const share = await saveShare({
    //   tryOnId,
    //   platform,
    //   couponUnlocked: true,
    // });

    // TODO: Generovanie a uloženie couponu (keď bude Convex ready)
    // const couponCode = generateCouponCode();
    // await createCoupon({
    //   code: couponCode,
    //   shopId,
    //   productId,
    //   discount: 10, // z widget config
    // });

    // TODO: Odpočítanie kreditu za share (keď bude Convex ready)
    // await deductCredit(shopId, 0.25); // rozdiel medzi share a private

    // Mock response
    const couponCode = generateCouponCode();

    return NextResponse.json({
      success: true,
      shared: true,
      couponCode,
      shareId: `mock-share-${Date.now()}`,
    });
  } catch (error) {
    console.error("Error in share tracking:", error);
    return NextResponse.json(
      { error: "Nepodarilo sa spracovať share" },
      { status: 500 },
    );
  }
}
