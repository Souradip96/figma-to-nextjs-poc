import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/advikosh";

// Server-side autocomplete proxy. The Mantra API key stays on the server.
// Empty `q` returns a default set of popular products for the initial dropdown.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const limit = Math.min(Number(searchParams.get("limit") || "10") || 10, 12);

  try {
    const results = await searchProducts(q, limit);
    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json(
      { results: [], error: error instanceof Error ? error.message : "Failed" },
      { status: 502 }
    );
  }
}
