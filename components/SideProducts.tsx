"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Item {
  name: string;
  image: string;
  price: number;
  currency: string;
  category?: string;
}

const FALLBACK: Item[] = [
  {
    name: "Sport Water Resistance Watch",
    category: "xomia",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e5ee7a3e497e0ef5add88f7d489eca8e15a004d1?placeholderIfAbsent=true",
    price: 0,
    currency: "$",
  },
  {
    name: "OKODo hero 11+ black",
    category: "Camera",
    image:
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/587d5e822b95c1c44ac307422108871e377c7cc4?placeholderIfAbsent=true",
    price: 169,
    currency: "$",
  },
];

function Tile({ item }: { item: Item }) {
  return (
    <a
      href="#"
      className="group flex overflow-hidden relative flex-col items-start p-6 w-full text-white rounded-xl aspect-[1.437]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.name}
        className="object-cover absolute inset-0 transition-transform duration-300 size-full group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      {item.category ? (
        <small className="relative text-xs tracking-wide uppercase text-white/80">
          {item.category}
        </small>
      ) : null}
      <h3 className="relative mt-auto text-xl font-semibold leading-6 line-clamp-2 max-w-[80%]">
        {item.name}
      </h3>
      {item.price > 0 ? (
        <span className="relative mt-2 text-lg font-bold text-green-400">
          from {formatPrice(item.currency, item.price)}
        </span>
      ) : null}
      <span className="relative mt-3 px-4 py-2 text-xs font-medium uppercase rounded-lg bg-white/95 text-black">
        Shop Now
      </span>
    </a>
  );
}

export default function SideProducts({ products }: { products?: Item[] }) {
  const items = (products && products.length >= 2 ? products : FALLBACK).slice(
    0,
    2
  );

  return (
    <aside className="grow space-y-4 max-md:mt-4">
      {items.map((item, index) => (
        <Tile key={index} item={item} />
      ))}
    </aside>
  );
}
