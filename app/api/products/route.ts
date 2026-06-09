import { NextResponse } from "next/server";
import { getProducts } from "@/lib/advikosh";

// Public proxy for the storefront product catalog. The browser calls this
// route; the Mantra API key stays on the server inside getProducts().
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const limit = Math.min(Number(searchParams.get("limit") || "8") || 8, 24);

  try {
    const { products } = await getProducts({ category, limit });
    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json(
      { products: [], error: error instanceof Error ? error.message : "Failed" },
      { status: 502 }
    );
  }
}
