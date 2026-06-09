"use client";
import React from "react";

interface CategorySectionProps {
  title: string;
  heroImage: string;
  heroTitle: string;
  heroSubtitle?: string;
  categories: Array<{
    name: string;
    items: string;
    icon: string;
  }>;
  productSlider: string;
  sliderImages?: string[];
}

export default function CategorySection({
  title,
  heroImage,
  heroTitle,
  heroSubtitle,
  categories,
  productSlider,
  sliderImages,
}: CategorySectionProps) {
  return (
    <section className="flex flex-col px-8 py-8 mt-4 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-10 self-start max-md:max-w-full">
        <h2 className="text-lg font-bold leading-tight text-black uppercase">
          {title}
        </h2>
        <a href="#" className="my-auto text-sm text-right text-stone-500">
          View All
        </a>
      </div>

      <div className="pt-0.5 pb-6 mt-9 border-b border-neutral-400 border-opacity-30 max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <div className="flex overflow-hidden relative flex-col grow items-start py-8 pr-20 pl-8 font-medium min-h-[200px] max-md:px-5 max-md:mt-10 max-md:max-w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImage}
                alt={heroTitle}
                className="object-cover absolute inset-0 size-full"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/40" />
              <h3 className="relative text-2xl leading-7 text-black uppercase line-clamp-2 max-w-[70%]">
                {heroTitle}
              </h3>
              {heroSubtitle && (
                <p className="relative mt-7 text-xs leading-relaxed text-stone-500">
                  {heroSubtitle}
                </p>
              )}
              <button className="flex relative flex-col justify-center px-4 py-3 mt-5 text-xs text-center text-white uppercase rounded-lg bg-neutral-800">
                shop now
              </button>
            </div>
          </div>

          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <div className="self-stretch my-auto w-full max-md:mt-10 max-md:max-w-full">
              <div className="grid grid-cols-3 gap-5 max-md:max-w-full">
                {categories.map((category, index) => (
                  <div key={index} className="flex flex-col items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={category.icon}
                      alt={category.name}
                      className="object-cover w-[50px] h-[50px] rounded-lg bg-zinc-50"
                    />
                    <h4 className="mt-2 text-sm font-bold leading-tight text-black text-center">
                      {category.name}
                    </h4>
                    <span className="mt-2 text-xs text-stone-500">
                      {category.items}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 items-center mx-2.5 mt-5 text-xs leading-3 text-black whitespace-nowrap max-md:max-w-full">
        <button className="flex flex-col justify-center self-stretch px-4 py-7 my-auto rounded-md bg-slate-100">
          prev
        </button>
        {sliderImages && sliderImages.length ? (
          <div className="grid flex-1 grid-cols-6 gap-3 max-md:grid-cols-3">
            {sliderImages.slice(0, 6).map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-lg border bg-zinc-50 border-zinc-100 aspect-square"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt="Product"
                  loading="lazy"
                  className="object-cover size-full"
                />
              </div>
            ))}
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={productSlider}
            alt="Product slider"
            className="object-contain self-stretch w-full aspect-[2.36] max-md:max-w-full"
          />
        )}
        <button className="flex flex-col justify-center items-start self-stretch px-5 py-7 my-auto rounded-md bg-slate-100">
          next
        </button>
      </div>
    </section>
  );
}
