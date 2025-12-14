import { type NextRequest, NextResponse } from "next/server";
import type { WidgetConfig } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json(
        { error: "Chýba productId parameter" },
        { status: 400 },
      );
    }

    // TODO: Načítanie z DB (keď bude Convex ready)
    // const product = await getProduct(productId);
    // if (!product) {
    //   return NextResponse.json(
    //     { error: "Produkt nebol nájdený" },
    //     { status: 404 },
    //   );
    // }

    // Mock data pre development
    const mockProduct: WidgetConfig = {
      productId,
      productName: "Demo Product",
      productImage: "/placeholder-product.jpg",
      enableShare: true,
      enableCoupon: true,
      couponDiscount: 10,
    };

    return NextResponse.json(mockProduct);
  } catch (error) {
    console.error("Error fetching widget config:", error);
    return NextResponse.json(
      { error: "Nepodarilo sa načítať konfiguráciu widgetu" },
      { status: 500 },
    );
  }
}
