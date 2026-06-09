import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/advikosh";

// Public proxy for the full storefront catalog. The browser calls this route;
// the Mantra API key stays on the server inside getCatalog().
export async function GET() {
  try {
    const catalog = await getCatalog();
    return NextResponse.json(catalog);
  } catch (error) {
    return NextResponse.json(
      {
        products: [],
        byCategory: {},
        categories: [],
        error: error instanceof Error ? error.message : "Failed",
      },
      { status: 502 }
    );
  }
}
