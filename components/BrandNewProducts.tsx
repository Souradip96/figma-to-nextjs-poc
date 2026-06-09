"use client";
import React from "react";

export default function BrandNewProducts() {
  const products = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/bc6454413b382277d23899c753f2001e6d70bd3a?placeholderIfAbsent=true",
      title: "Zumac Steel Computer Case",
      description: "And an option to upgrade every three years",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0652800c3316f21b705c0cd3a4b6873166b9c06c?placeholderIfAbsent=true",
      title: "Summer Sale with Sale up to 50% OFF for Foam Gaming Chair.",
      description: "Limited time offer. Hurry up",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/ca6d28d1170f2c937f22976d7d1cce4fd8e54bf3?placeholderIfAbsent=true",
      title: "Summer Sale with Sale up to 50% OFF for Foam Gaming Chair.",
      description: "Limited time offer. Hurry up",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/41f95a3c4a895e60d2a4cb23d89752b6264a57aa?placeholderIfAbsent=true",
      title: "iPed Pro Mini 6 - Powerful l in hand",
      description:
        "From $19.99/month for 36 months. $280.35 final payment due in month 37",
    },
  ];

  return (
    <section className="p-8 mt-4 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between w-full text-black max-md:max-w-full">
        <h2 className="my-auto text-lg font-bold leading-tight uppercase">
          brand new for you
        </h2>
        <div className="flex gap-10 items-start px-3.5 py-0.5 text-xs leading-3 text-right text-black whitespace-nowrap bg-slate-200 rounded-[30px]">
          <button>prev</button>
          <button>next</button>
        </div>
      </div>
      <div className="mt-9 max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          {products.map((product, index) => (
            <div key={index} className="w-3/12 max-md:ml-0 max-md:w-full">
              <div className="flex flex-col grow max-md:mt-2.5">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-contain w-full aspect-[1.32]"
                />
                <h3 className="mt-6 text-base font-bold leading-tight text-black">
                  {product.title}
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-stone-500">
                  {product.description}
                </p>
                <button className="flex flex-col justify-center self-start px-8 py-3.5 mt-5 text-xs font-medium text-center text-green-600 uppercase rounded-xl border border-green-600 border-solid max-md:px-5">
                  shop now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
