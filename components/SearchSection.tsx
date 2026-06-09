"use client";
import React from "react";

export default function SearchSection() {
  return (
    <section className="flex flex-wrap gap-10 px-9 py-4 w-full bg-green-600 rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap flex-auto">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0503295c84394b54f7bde9895f6e6c55cc8f61a7?placeholderIfAbsent=true"
          alt="Search logo"
          className="object-contain shrink-0 max-w-full rounded aspect-[3.17] w-[143px]"
        />
        <div className="flex flex-auto gap-10 px-3 py-4 bg-white">
          <input
            type="text"
            placeholder="Search anything..."
            className="text-sm text-neutral-400 bg-transparent border-none outline-none flex-1"
          />
          <button className="self-start text-sm font-black leading-none text-center text-black">
            🔍
          </button>
        </div>
      </div>
      <div className="flex flex-wrap flex-auto gap-10 my-auto text-sm font-medium text-center text-white uppercase max-md:max-w-full">
        <span className="basis-auto">free shipping over $199</span>
        <span className="basis-auto">30 days money back</span>
        <span className="basis-auto">100% secure payment</span>
      </div>
    </section>
  );
}
