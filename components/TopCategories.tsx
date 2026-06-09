"use client";
import React from "react";

export default function TopCategories() {
  const categories = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4f32015a50eec34f83f85184aa119820d751794f?placeholderIfAbsent=true",
      name: "Laptops",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/7232d198ac38dea4513276e5814d9e2065b96139?placeholderIfAbsent=true",
      name: "PC Gaming",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/d4698bdc93a28dc4e582fce24dc6cb41aa503b6f?placeholderIfAbsent=true",
      name: "Headphones",
    },
    {
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/d88a807985dce79d99d3cfd01cd4507a8b7bbfb8?placeholderIfAbsent=true",
      name: "Monitors",
    },
  ];

  return (
    <section className="grow px-8 pt-8 pb-12 w-full bg-white rounded-xl max-md:px-5 max-md:mt-4 max-md:max-w-full">
      <div className="flex gap-5 max-md:flex-col">
        <div className="w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex flex-col items-start w-full max-md:mt-10">
            <div className="flex gap-8">
              <h2 className="text-lg font-bold leading-tight text-black uppercase basis-auto">
                top categories
              </h2>
              <a href="#" className="text-sm text-stone-500">
                View All
              </a>
            </div>
            <div className="flex gap-8 mt-12 ml-4 text-sm font-semibold leading-relaxed text-center text-black max-md:mt-10 max-md:ml-2.5">
              {categories.slice(0, 2).map((category, index) => (
                <div key={index} className="flex flex-col whitespace-nowrap">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="object-contain aspect-[1.9] w-[114px]"
                  />
                  <span className="self-center mt-3">{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex flex-col w-full text-black whitespace-nowrap max-md:mt-10">
            <div className="flex gap-10 items-start self-end px-3.5 py-0.5 text-xs leading-3 text-right bg-slate-200 rounded-[30px]">
              <button>prev</button>
              <button>next</button>
            </div>
            <div className="flex gap-8 self-start mt-9 text-sm font-semibold leading-relaxed text-center">
              {categories.slice(2).map((category, index) => (
                <div key={index} className="flex flex-col">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="object-contain aspect-[1.9] w-[114px]"
                  />
                  <span className="self-center mt-3">{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
