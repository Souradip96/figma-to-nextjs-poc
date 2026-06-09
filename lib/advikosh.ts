// Server-side data layer for the Mantra (mantra-api-tools) merchant API.
// The API key is read from the environment and is NEVER sent to the browser —
// it is only used here and inside the /api route handlers.

const API_BASE =
  process.env.MANTRA_API_BASE || "https://smb.mantracollab.com/api/v1";
// Never hardcode the key — it must come from the environment (.env.local).
const API_KEY = process.env.MANTRA_API_KEY || "";
const WEBSITE_ID =
  process.env.ADVIKOSH_WEBSITE_ID || "690e61afc378000885d085e9";

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  images: string[];
  price: number;
  compareAtPrice: number | null;
  currency: string;
  discountPct: number | null;
  savings: number | null;
  inStock: boolean;
}

export interface Category {
  name: string;
  count: number;
  image: string;
}

export interface Catalog {
  products: Product[];
  byCategory: Record<string, Product[]>;
  categories: Category[];
}

interface RawInventory {
  price?: number;
  compareAtPrice?: number;
  currency?: string;
  quantity?: number;
}

interface RawProduct {
  _id: string;
  name: string;
  category?: string;
  description?: string;
  images?: string[];
  inventory?: RawInventory[];
}

// Top Advikosh categories used to seed the storefront sections.
const TOP_CATEGORIES = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Pendants",
  "Bracelets",
  "Bangles",
  "Necklace Sets",
  "Necklace",
];

function normalize(p: RawProduct): Product {
  const inventory = (p.inventory || []).filter(
    (i) => typeof i.price === "number"
  );
  const cheapest = inventory.length
    ? inventory.reduce((a, b) => ((a.price ?? 0) <= (b.price ?? 0) ? a : b))
    : undefined;

  const price = cheapest?.price ?? 0;
  const compareAtPrice =
    cheapest?.compareAtPrice && cheapest.compareAtPrice > price
      ? cheapest.compareAtPrice
      : null;
  const discountPct = compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : null;
  const savings = compareAtPrice
    ? Math.round((compareAtPrice - price) * 100) / 100
    : null;
  const images = (p.images || []).filter(Boolean);

  return {
    id: p._id,
    name: p.name,
    category: p.category || "Jewellery",
    description: p.description || "",
    image: images[0] || "",
    images,
    price,
    compareAtPrice,
    currency: cheapest?.currency || "C$",
    discountPct,
    savings,
    inStock: inventory.some((i) => (i.quantity ?? 0) > 0),
  };
}

async function apiGet(
  path: string
): Promise<{ data: RawProduct[]; total: number }> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { Authorization: `Bearer ${API_KEY}`, Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Mantra API ${res.status} for ${path}`);
  const json = await res.json();
  return {
    data: Array.isArray(json?.data) ? (json.data as RawProduct[]) : [],
    total: json?.pagination?.total ?? 0,
  };
}

/** Fetch products, optionally filtered by category. */
export async function getProducts(
  opts: { category?: string; limit?: number } = {}
): Promise<{ products: Product[]; total: number }> {
  const { category, limit = 8 } = opts;
  const params = new URLSearchParams({ limit: String(limit) });
  if (category && category !== "All") params.set("category", category);
  const { data, total } = await apiGet(
    `/websites/${WEBSITE_ID}/products?${params.toString()}`
  );
  const products = data.map(normalize).filter((p) => p.image && p.price > 0);
  return { products, total };
}

/**
 * Server-side autocomplete. With an empty query it returns a default set of
 * popular products (used to pre-populate the search dropdown on focus).
 */
export async function searchProducts(
  query: string,
  limit = 10
): Promise<Product[]> {
  const q = query.trim();
  if (!q) {
    const { products } = await getProducts({ limit });
    return products;
  }
  const params = new URLSearchParams({
    websiteId: WEBSITE_ID,
    q,
    limit: String(limit),
  });
  const { data } = await apiGet(
    `/products/autocomplete/search?${params.toString()}`
  );
  return data.map(normalize).filter((p) => p.name);
}

/**
 * Build the full storefront catalog in one shot: a mixed product pool, products
 * grouped by category, and the category list with live counts + a cover image.
 */
export async function getCatalog(): Promise<Catalog> {
  const results = await Promise.all(
    TOP_CATEGORIES.map((category) =>
      getProducts({ category, limit: 8 })
        .then((r) => ({ category, ...r }))
        .catch(() => ({ category, products: [] as Product[], total: 0 }))
    )
  );

  const byCategory: Record<string, Product[]> = {};
  const categories: Category[] = [];
  const products: Product[] = [];

  for (const r of results) {
    byCategory[r.category] = r.products;
    if (r.products.length) {
      categories.push({
        name: r.category,
        count: r.total || r.products.length,
        image: r.products[0].image,
      });
    }
    products.push(...r.products);
  }

  return { products, byCategory, categories };
}
