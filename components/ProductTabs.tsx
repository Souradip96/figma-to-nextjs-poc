"use client";
import React, { useState } from "react";
import { formatPrice } from "@/lib/format";

interface P {
  id?: string;
  name: string;
  image: string;
  category: string;
  price: number;
  currency: string;
  compareAtPrice?: number | null;
  discountPct?: number | null;
  inStock?: boolean;
}

interface Tab {
  label: string;
  products: P[];
}

const FALLBACK_TABS: Tab[] = [
  {
    label: "Best seller",
    products: [
      {
        name: "BOSO 2 Wireless On Ear Headphone",
        category: "Headphone",
        image:
          "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/be40df1a65f8e17ae37363e74431fdbd7a977583?placeholderIfAbsent=true",
        price: 359,
        currency: "$",
      },
      {
        name: "Opplo Watch Series 8 GPS + Cellular Stainless Steel Case",
        category: "Watch",
        image:
          "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/789e5b770f8cd34bff07b9148a495f9c287c24d1?placeholderIfAbsent=true",
        price: 979,
        currency: "$",
      },
    ],
  },
];

function ProductCard({ product }: { product: P }) {
  return (
    <a
      href="#"
      className="group flex flex-col overflow-hidden bg-white rounded-xl border transition-shadow border-zinc-100 hover:shadow-lg"
    >
      <div className="overflow-hidden relative bg-zinc-50 aspect-square">
        {product.discountPct ? (
          <span className="absolute top-2.5 left-2.5 z-10 px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-md">
            -{product.discountPct}%
          </span>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="object-cover absolute inset-0 transition-transform duration-300 size-full group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1 gap-2 p-4">
        <span className="text-xs font-semibold tracking-wide text-green-600 uppercase">
          {product.category}
        </span>
        <h3 className="text-sm font-medium leading-5 text-black line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>
        <div className="flex gap-2 items-baseline mt-auto">
          <span className="text-lg font-bold text-black">
            {formatPrice(product.currency, product.price)}
          </span>
          {product.compareAtPrice ? (
            <span className="text-sm line-through text-stone-400">
              {formatPrice(product.currency, product.compareAtPrice)}
            </span>
          ) : null}
        </div>
      </div>
    </a>
  );
}

export default function ProductTabs({ tabs }: { tabs?: Tab[] }) {
  const data = tabs && tabs.length ? tabs : FALLBACK_TABS;
  const [active, setActive] = useState(0);
  const products = data[Math.min(active, data.length - 1)]?.products ?? [];

  return (
    <section className="px-9 pt-9 pb-12 mt-4 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between items-center w-full max-md:mr-1.5 max-md:max-w-full">
        <div className="flex flex-wrap gap-x-10 gap-y-2 self-start text-lg text-center text-black uppercase">
          {data.map((tab, index) => (
            <button
              key={tab.label}
              onClick={() => setActive(index)}
              className={`pb-1 border-b-2 transition-colors ${
                active === index
                  ? "font-semibold border-green-600 text-black"
                  : "border-transparent text-stone-500 hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <a href="#" className="text-sm text-right text-stone-500">
          View All
        </a>
      </div>

      <div className="grid grid-cols-5 gap-5 mt-8 w-full max-lg:grid-cols-3 max-sm:grid-cols-2">
        {products.map((product, index) => (
          <ProductCard key={product.id ?? index} product={product} />
        ))}
      </div>
    </section>
  );
}
