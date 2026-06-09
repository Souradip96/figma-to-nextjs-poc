"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Tile {
  id?: string;
  name: string;
  image: string;
  price: number;
  currency: string;
}

const FALLBACK: Tile[] = [
  {
    name: "Sono Playgo 5",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/03b34b3163ed4b50a40ce107e0a6f409c1d7d9dd?placeholderIfAbsent=true",
    price: 569,
    currency: "$",
  },
  {
    name: "Logitek Bluetooth Keyboard",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9dc14c013a855fc3c1de75a26323a365389c4974?placeholderIfAbsent=true",
    price: 0,
    currency: "$",
  },
];

export default function ProductShowcase({ products }: { products?: Tile[] }) {
  const items = (products && products.length >= 2 ? products : FALLBACK).slice(
    0,
    2
  );

  return (
    <section className="mt-4 max-md:max-w-full">
      <div className="flex gap-5 max-md:flex-col">
        {items.map((item, index) => (
          <div key={item.id ?? index} className="w-6/12 max-md:ml-0 max-md:w-full">
            <a
              href="#"
              className="group flex overflow-hidden relative flex-col grow items-start py-5 pr-16 pl-5 text-black rounded-xl aspect-[2.642] max-md:pr-5 max-md:mt-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                className="object-cover absolute inset-0 size-full transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
              <h3 className="relative text-base font-medium leading-5 line-clamp-2 max-w-[62%]">
                {item.name}
              </h3>
              {item.price > 0 && (
                <span className="relative mt-2 text-sm">
                  from{" "}
                  <span className="font-semibold text-green-600">
                    {formatPrice(item.currency, item.price)}
                  </span>
                </span>
              )}
              <span className="relative mt-auto text-xs uppercase underline">
                Discover now
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
