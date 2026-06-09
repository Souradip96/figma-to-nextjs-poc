"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Feature {
  name: string;
  image: string;
  price: number;
  currency: string;
  description?: string;
}

const FALLBACK: Feature = {
  name: "Noise Cancelling Headphone",
  image:
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/428baae3bb3c5dffbfaf80c0fb41dcea3f26346f?placeholderIfAbsent=true",
  price: 0,
  currency: "$",
  description: "Boso Over-Ear Headphone",
};

export default function HeroBanner({ product }: { product?: Feature }) {
  const item = product ?? FALLBACK;
  const tagline =
    item.description && item.description.length > 4
      ? item.description.slice(0, 70)
      : "Crafted to define your elegance";

  return (
    <section className="w-full max-md:mt-4 max-md:max-w-full">
      <div className="flex overflow-hidden relative flex-col items-start pt-12 pr-5 pb-5 pl-16 w-full text-xs text-white rounded-xl min-h-[310px] max-md:pl-5 max-md:max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          className="object-cover absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <h1 className="relative text-3xl font-bold leading-9 max-w-[55%] line-clamp-3">
          {item.name}
        </h1>
        <div className="relative mt-6 ml-6 max-w-[55%] max-md:ml-2.5">
          {tagline}
        </div>
        {item.price > 0 && (
          <div className="relative mt-3 ml-6 text-base font-semibold max-md:ml-2.5">
            from {formatPrice(item.currency, item.price)}
          </div>
        )}
        <button className="flex relative flex-col justify-center px-4 py-3.5 mt-8 font-medium text-black uppercase bg-white rounded-xl max-md:mt-10">
          buy now
        </button>
        <div className="flex relative gap-3 items-start self-end px-5 py-1 mt-auto text-xs text-black bg-white rounded-3xl">
          <button className="leading-3">prev</button>
          <span className="text-sm text-center">3 / 3</span>
          <button className="leading-3">next</button>
        </div>
      </div>
    </section>
  );
}
