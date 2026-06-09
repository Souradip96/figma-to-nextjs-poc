"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Item {
  id?: string;
  image: string;
  name: string;
  price: number;
  currency: string;
  compareAtPrice?: number | null;
  savings?: number | null;
  inStock?: boolean;
}

const FALLBACK: Item[] = [
  {
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/b58b521017840556483abd9d6af6b68bac9ab4ea?placeholderIfAbsent=true",
    name: "Xomie Remid 8 Sport Water Resitance Watch",
    price: 579,
    currency: "$",
    inStock: true,
  },
  {
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/b30c2285daece074d053951982a2a30e3f85b785?placeholderIfAbsent=true",
    name: "Microte Surface 2.0 Laptop",
    price: 979,
    currency: "$",
    inStock: true,
  },
  {
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/7ff810e5207c98410eda384e1ea9272b56ec3c9e?placeholderIfAbsent=true",
    name: "aPod Pro Tablet 2023 LTE + Wifi, GPS Cellular 12.9 Inch, 512GB",
    price: 979,
    currency: "$",
  },
  {
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/206f7141d45e06c835a25f188214227338bdb708?placeholderIfAbsent=true",
    name: "SROK Smart Phone 128GB, Oled Retina",
    price: 579,
    currency: "$",
    compareAtPrice: 779,
    savings: 192,
  },
];

export default function RecentlyViewed({ products }: { products?: Item[] }) {
  const items = (products && products.length >= 4 ? products : FALLBACK).slice(
    0,
    4
  );

  return (
    <section className="px-8 py-9 mt-4 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between w-full max-md:max-w-full">
        <div className="flex gap-8 my-auto">
          <h2 className="text-lg font-bold leading-tight text-black uppercase basis-auto">
            your recently viewed
          </h2>
          <a href="#" className="text-sm text-stone-500">
            View All
          </a>
        </div>
        <div className="flex gap-10 items-start px-3.5 py-0.5 text-xs leading-3 text-right text-black whitespace-nowrap bg-slate-200 rounded-[30px]">
          <button>prev</button>
          <button>next</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-8 mx-3 mt-12 w-full max-w-[1218px] max-md:mt-10 max-md:mr-2.5 max-md:max-w-full">
        {items.map((product, index) => (
          <div key={product.id ?? index} className="flex items-start">
            <div className="flex overflow-hidden relative flex-col items-start pt-1 pb-16 text-xs text-white uppercase whitespace-nowrap rounded-lg aspect-[1.333] w-[120px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="object-cover absolute inset-0 size-full"
              />
              {product.savings ? (
                <div className="flex relative flex-col px-2.5 py-2 bg-green-600 rounded-lg">
                  <span className="self-start uppercase">save</span>
                  <span className="mt-1.5 font-medium leading-tight">
                    {formatPrice(product.currency, product.savings)}
                  </span>
                </div>
              ) : product.inStock ? (
                <div className="flex relative flex-col justify-center p-2 rounded-md bg-neutral-800">
                  <span>new</span>
                </div>
              ) : null}
            </div>
            <div className="flex flex-col font-bold text-black w-[150px]">
              <h3 className="mt-3.5 text-sm leading-5 line-clamp-3">
                {product.name}
              </h3>
              <div className="flex gap-2 mt-5 leading-tight">
                <span
                  className={`text-base ${
                    product.compareAtPrice ? "text-red-600" : "text-black"
                  }`}
                >
                  {formatPrice(product.currency, product.price)}
                </span>
                {product.compareAtPrice ? (
                  <span className="text-sm line-through text-stone-500">
                    {formatPrice(product.currency, product.compareAtPrice)}
                  </span>
                ) : null}
              </div>
            </div>
            {index < items.length - 1 && (
              <div className="flex shrink-0 self-start ml-4 bg-gray-200 rounded-2xl h-[30px] w-[30px]"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
