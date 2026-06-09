"use client";
import React from "react";

export default function Header() {
  return (
    <header className="px-8 py-5 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between w-full text-black max-md:mr-1.5 max-md:max-w-full">
        <div className="flex gap-5 text-xs">
          <div className="flex flex-col justify-center items-start px-6 py-2.5 bg-violet-100 rounded-md max-md:pl-5">
            <span>Hotline 24/7</span>
          </div>
          <div className="my-auto font-bold basis-auto">(025) 3886 25 16</div>
        </div>
        <nav className="flex gap-2.5 items-start self-start">
          <a href="#" className="grow self-stretch my-auto text-sm">
            Sell on Swoo
          </a>
          <a href="#" className="self-stretch my-auto text-sm">
            Order Tracki
          </a>
          <div className="flex gap-3.5 px-5 py-1 border-r border-neutral-400 border-opacity-60">
            <button className="text-sm">USD</button>
            <span className="self-start text-xs font-black leading-none">
              ▼
            </span>
          </div>
          <div className="flex gap-1 mt-1.5 text-sm">
            <img
              src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/df20016252a5d5bef52ea098bf73ded4942cdcce?placeholderIfAbsent=true"
              alt="Language flag"
              className="object-contain shrink-0 self-start aspect-square w-[15px]"
            />
            <button>Eng</button>
          </div>
          <span className="mt-3 text-xs font-black leading-none">▼</span>
        </nav>
      </div>
    </header>
  );
}
