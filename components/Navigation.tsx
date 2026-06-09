"use client";
import React from "react";

export default function Navigation() {
  return (
    <nav className="flex flex-wrap gap-5 justify-between mt-8 w-full max-md:max-w-full">
      <div className="flex gap-8 items-center self-start text-black uppercase max-md:max-w-full">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/414326919c0bd13e59b9ed45948b526350843f90?placeholderIfAbsent=true"
          alt="Swoo Logo"
          className="object-contain shrink-0 self-stretch max-w-full aspect-[4.03] w-[161px]"
        />
        <div className="flex gap-2 self-stretch my-auto">
          <a href="#" className="text-sm font-bold">
            Homes
          </a>
          <span className="text-xs font-black leading-none">▼</span>
        </div>
        <div className="flex gap-2 self-stretch my-auto">
          <a href="#" className="text-sm font-bold">
            Pages
          </a>
          <span className="text-xs font-black leading-none">▼</span>
        </div>
        <div className="flex gap-2 self-stretch my-auto">
          <a href="#" className="grow text-sm font-bold">
            Products
          </a>
          <span className="text-xs font-black leading-none">▼</span>
        </div>
        <a href="#" className="self-stretch my-auto text-sm font-bold">
          Contact
        </a>
      </div>
      <div className="flex gap-10">
        <div className="flex flex-auto gap-3.5 self-start uppercase">
          <div className="flex shrink-0 w-10 h-10 bg-violet-100 rounded-3xl"></div>
          <img
            src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/ce5bb826e197f9f7ff4aebf025494cb96efe9b44?placeholderIfAbsent=true"
            alt="User avatar"
            className="object-contain shrink-0 w-10 rounded-3xl aspect-square"
          />
          <div className="flex shrink-0 w-10 h-10 bg-violet-100 rounded-3xl"></div>
          <div className="flex flex-col my-auto">
            <small className="self-start text-xs text-stone-500">welcome</small>
            <a href="#" className="mt-2.5 text-sm font-bold text-black">
              log in / Register
            </a>
          </div>
        </div>
        <div className="flex gap-3 whitespace-nowrap">
          <div className="flex flex-col items-center px-2.5 pt-6 text-xs leading-loose text-center text-white bg-violet-100 rounded-3xl h-[45px] w-[45px]">
            <div className="flex flex-col justify-center items-center px-1.5 w-5 h-5 bg-green-600 rounded-xl">
              <span>5</span>
            </div>
          </div>
          <div className="flex flex-col my-auto uppercase">
            <small className="self-start text-xs text-stone-500">cart</small>
            <a href="#" className="mt-2.5 text-sm font-bold text-black">
              $1,689.00
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
