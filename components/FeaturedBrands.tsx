"use client";
import React from "react";

interface Collection {
  name: string;
  image: string;
  count?: number;
}

const FALLBACK: Collection[] = [
  { name: "Earrings", image: "" },
  { name: "Necklaces", image: "" },
  { name: "Rings", image: "" },
  { name: "Pendants", image: "" },
  { name: "Bracelets", image: "" },
];

export default function FeaturedBrands({
  collections,
}: {
  collections?: Collection[];
}) {
  const items = (
    collections && collections.length ? collections : FALLBACK
  ).slice(0, 6);

  return (
    <section className="px-8 py-8 w-full bg-white rounded-xl max-md:px-5 max-md:mt-4 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between items-center">
        <h2 className="text-lg font-bold leading-tight text-black uppercase">
          shop by collection
        </h2>
        <a href="#" className="text-sm text-right text-stone-500">
          View All
        </a>
      </div>

      <div className="grid grid-cols-5 gap-4 mt-10 max-sm:grid-cols-3">
        {items.map((item, index) => (
          <a
            key={index}
            href="#"
            className="flex flex-col gap-3 items-center text-center group"
          >
            <div className="overflow-hidden w-full rounded-full border border-zinc-100 bg-zinc-50 aspect-square">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover transition-transform duration-300 size-full group-hover:scale-105"
                />
              ) : null}
            </div>
            <span className="text-sm font-semibold text-black">{item.name}</span>
            {typeof item.count === "number" ? (
              <span className="-mt-2 text-xs text-stone-500">
                {item.count} items
              </span>
            ) : null}
          </a>
        ))}
      </div>
    </section>
  );
}
