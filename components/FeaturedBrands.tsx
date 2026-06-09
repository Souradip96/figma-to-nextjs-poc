"use client";
import React from "react";

export default function FeaturedBrands() {
  const brandImages = [
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/57401a41a3b21b8994a475723976e47b99891954?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/c3d173076f37e2b53cb27a12125a25e47756127f?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/c05ca5157c3a26cb7f28aafdc0ae806bff9d7c38?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/3ce6b5f597906dbb9c47379d2babdabc36314650?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/8dfad9db5327656e75d13b73593d81284b4395f6?placeholderIfAbsent=true",
  ];

  const bottomBrands = [
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4f2a8fcf931034a6454df60bbcc51c9dbdcfa245?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/11ff80693e591ca37afb0e4ce842ba5b67b3597a?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/ac232887423f9600e8b1e746cfd164a0d291cbc3?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/28beffca65016542837ce4911d82cd8813e09fd4?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/1dcf9e203e69caba19244dca73be89d0b807797c?placeholderIfAbsent=true",
  ];

  return (
    <section className="px-8 py-8 mx-auto w-full bg-white rounded-xl max-md:px-5 max-md:mt-4 max-md:max-w-full">
      <div className="flex flex-wrap gap-10 max-md:max-w-full">
        <div className="flex flex-col items-start">
          <h2 className="text-lg font-bold leading-tight text-black uppercase">
            featured brands
          </h2>
          <div className="flex gap-7 mt-11 ml-2.5 max-md:mt-10">
            <img
              src={brandImages[0]}
              alt="Brand logo"
              className="object-contain shrink-0 aspect-[2.77] w-[97px]"
            />
            <img
              src={brandImages[1]}
              alt="Brand logo"
              className="object-contain shrink-0 self-start aspect-[2.72] w-[79px]"
            />
          </div>
        </div>
        <div className="flex flex-col grow shrink-0 my-auto basis-0 w-fit">
          <a href="#" className="self-end text-sm text-right text-stone-500">
            View All
          </a>
          <div className="flex gap-10 items-start self-start mt-11 max-md:mt-10">
            {brandImages.slice(2).map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Brand logo"
                className="object-contain shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-5 justify-between items-start mt-10 mr-3 ml-3.5 max-md:mr-2.5">
        {bottomBrands.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="Brand logo"
            className="object-contain shrink-0"
          />
        ))}
      </div>
    </section>
  );
}
