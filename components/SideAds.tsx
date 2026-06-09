"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Item {
  name: string;
  image: string;
  price: number;
  currency: string;
  compareAtPrice?: number | null;
  discountPct?: number | null;
}

const FALLBACK: Item[] = [
  {
    name: "Special Offer",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/d4011606214dbdaa9f2ca622749dd5fc03666548?placeholderIfAbsent=true",
    price: 0,
    currency: "$",
  },
  {
    name: "New Arrival",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/070eaf46659e1b15cc3700d442f08a3b2b793330?placeholderIfAbsent=true",
    price: 0,
    currency: "$",
  },
  {
    name: "Best Seller",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/2d01f26bbdc1c6abd9fa3ad31ecb00d22efae7c3?placeholderIfAbsent=true",
    price: 0,
    currency: "$",
  },
];

export default function SideAds({ products }: { products?: Item[] }) {
  const items = (products && products.length >= 3 ? products : FALLBACK).slice(
    0,
    3
  );

  return (
    <aside className="grow mt-8 space-y-3 max-md:mt-10">
      {items.map((item, index) => (
        <a
          key={index}
          href="#"
          className="group flex overflow-hidden relative items-end p-4 w-full text-white rounded-xl aspect-[1.67]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.name}
            className="object-cover absolute inset-0 transition-transform duration-300 size-full group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          {item.discountPct ? (
            <span className="absolute top-3 right-3 px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-md">
              -{item.discountPct}%
            </span>
          ) : null}
          <div className="relative">
            <h3 className="text-sm font-semibold leading-5 line-clamp-2">
              {item.name}
            </h3>
            {item.price > 0 ? (
              <div className="flex gap-2 items-baseline mt-1">
                <span className="text-base font-bold text-green-400">
                  {formatPrice(item.currency, item.price)}
                </span>
                {item.compareAtPrice ? (
                  <span className="text-xs line-through text-white/70">
                    {formatPrice(item.currency, item.compareAtPrice)}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </a>
      ))}
    </aside>
  );
}
