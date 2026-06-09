"use client";
import React from "react";
import { formatPrice } from "@/lib/format";

interface Deal {
  name: string;
  images: string[];
  price: number;
  currency: string;
  compareAtPrice?: number | null;
  description?: string;
}

const FALLBACK: Deal[] = [
  {
    name: "Xioma Redmi Note 11 Pro 256GB 2023, Black\nSmartphone",
    images: [
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e024413353eca69289592679141e494ca07f6ab4?placeholderIfAbsent=true",
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4df57acdae8828d94aa384eaec9a47c3d754a584?placeholderIfAbsent=true",
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/dd7a001d003fd659eda6550d30cb70055afa8ee3?placeholderIfAbsent=true",
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/8f62ec681c5d0d3d32429dcff37a2146a777ad99?placeholderIfAbsent=true",
      "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4e76850013e785c34d4c6ca0ecf7e5240027adeb?placeholderIfAbsent=true",
    ],
    price: 569,
    currency: "$",
    compareAtPrice: 759,
  },
];

export default function DealsOfTheDay({ deal }: { deal?: Deal }) {
  const item = deal ?? FALLBACK[0];
  const thumbs = item.images.slice(0, 4);
  const mainImage = item.images[item.images.length > 4 ? 4 : 0];
  const bullets = (item.description || "")
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12)
    .slice(0, 3);

  return (
    <section className="w-full max-md:mt-6 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between px-8 text-white bg-green-600 rounded-xl max-md:px-5 max-md:max-w-full">
        <h2 className="my-auto text-lg font-bold leading-tight uppercase">
          Deals of the day
        </h2>
        <a href="#" className="text-sm leading-5 text-right">
          View All
        </a>
      </div>
      <div className="z-10 px-8 py-8 -mt-8 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <div className="flex gap-3 items-start self-stretch my-auto max-md:mt-10 max-md:max-w-full">
              <div className="flex flex-col gap-3 shrink-0">
                {thumbs.map((src, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-md border bg-zinc-50 border-zinc-100 w-[48px] h-[48px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`View ${index + 1}`}
                      className="object-cover size-full"
                    />
                  </div>
                ))}
              </div>
              <div className="overflow-hidden flex-1 rounded-xl bg-zinc-50 aspect-[1.29]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mainImage}
                  alt={item.name}
                  className="object-cover size-full"
                />
              </div>
            </div>
          </div>
          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <div className="flex flex-col w-full max-md:mt-10">
              <span className="self-start ml-16 text-sm text-stone-500 max-md:ml-2.5">
                (12)
              </span>
              <h3 className="self-start mt-3 text-base font-bold leading-5 text-black whitespace-pre-line">
                {item.name}
              </h3>
              <div className="flex gap-2 items-baseline self-start mt-6 font-semibold leading-tight">
                <span className="text-2xl text-red-600">
                  {formatPrice(item.currency, item.price)}
                </span>
                {item.compareAtPrice ? (
                  <span className="text-base line-through text-stone-500">
                    {formatPrice(item.currency, item.compareAtPrice)}
                  </span>
                ) : null}
              </div>
              {bullets.length > 0 ? (
                <ul className="flex flex-col pr-8 pl-3.5 mt-6 text-xs leading-relaxed text-black list-disc max-md:pr-5 space-y-3">
                  {bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              ) : (
                <ul className="flex flex-col pr-8 pl-3.5 mt-6 text-xs leading-relaxed text-black list-disc max-md:pr-5 space-y-3">
                  <li>Hand-picked, quality-inspected before dispatch</li>
                  <li>Certified gemstones with premium plating</li>
                  <li>Please allow 15–25 days for delivery</li>
                </ul>
              )}
              <div className="flex gap-2 mt-6 max-md:mr-1.5">
                <div className="self-start text-sm font-medium leading-5 text-black uppercase">
                  <div className="flex shrink-0 h-7 bg-green-600 rounded-md"></div>
                  <p className="mt-11 max-md:mt-10 max-md:mr-2.5">
                    hurry up!
                    <br />
                    Promotion will
                    <br />
                    expires in
                  </p>
                </div>
                <div className="grow shrink-0 font-bold text-center whitespace-nowrap basis-0 w-fit">
                  <div className="flex shrink-0 h-7 bg-red-600 rounded-md w-[93px]"></div>
                  <div className="flex gap-2.5 mt-7 w-full">
                    {["02", "09", "32", "34"].map((time, index) => (
                      <div
                        key={index}
                        className="flex flex-col flex-1 py-3.5 pr-1 pl-2.5 rounded-md bg-slate-200"
                      >
                        <span className="self-start text-xl text-black">
                          {time}
                        </span>
                        <small className="self-center mt-5 text-sm text-stone-500">
                          {["d", "h", "m", "s"][index]}
                        </small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col pt-5 pb-1.5 mt-5 border-t border-zinc-200">
                <div className="flex overflow-hidden flex-col items-start bg-gray-200 rounded-xl max-md:pr-5">
                  <div className="flex shrink-0 h-2 bg-green-600 rounded-xl w-[157px]"></div>
                </div>
                <p className="self-start mt-3.5 text-sm leading-relaxed text-stone-500">
                  Sold: <span className="font-bold text-black">26/75</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
