"use client";
import React from "react";

interface CategoryGridProps {
  title: string;
  heroImage: string;
  heroTitle: string;
  categories: Array<{
    name: string;
    items: string;
    image: string;
  }>;
}

export default function CategoryGrid({
  title,
  heroImage,
  heroTitle,
  categories,
}: CategoryGridProps) {
  return (
    <section className="flex flex-col px-8 py-8 mx-auto w-full bg-white rounded-xl max-md:px-5 max-md:mt-2 max-md:max-w-full">
      <div className="flex gap-10 self-start">
        <h2 className="text-lg font-bold leading-tight text-black uppercase">
          {title}
        </h2>
        <a href="#" className="text-sm text-right text-stone-500">
          View All
        </a>
      </div>

      <div className="flex overflow-hidden relative flex-col items-start px-8 pt-9 pb-24 mt-9 text-sm font-bold leading-6 text-white whitespace-nowrap aspect-[1.937] max-md:px-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage}
          alt={heroTitle}
          className="object-cover absolute inset-0 size-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-black/15" />
        <h3 className="relative line-clamp-2">{heroTitle}</h3>
      </div>

      <div className="flex flex-col items-start pt-8 pr-12 pb-1.5 mt-8 w-full text-center border-t border-neutral-400 border-opacity-30 max-md:pr-5">
        <div className="grid grid-cols-2 gap-10">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col items-center max-w-full w-[120px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.name}
                className="object-cover self-stretch w-full bg-zinc-50 aspect-square rounded-[60px]"
              />
              <h4 className="mt-4 text-sm font-bold leading-relaxed text-black">
                {category.name}
              </h4>
              <span className="mt-3.5 text-xs text-stone-500">
                {category.items}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
