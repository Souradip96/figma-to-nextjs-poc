"use client";
import React from "react";

export default function SideProducts() {
  return (
    <aside className="grow max-md:mt-4">
      <div className="flex overflow-hidden relative flex-col items-end py-8 pr-6 pl-16 w-full text-black aspect-[1.437] max-md:px-5">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e5ee7a3e497e0ef5add88f7d489eca8e15a004d1?placeholderIfAbsent=true"
          alt="Sport Water Resistance Watch"
          className="object-cover absolute inset-0 size-full"
        />
        <small className="relative self-center ml-10 text-xs uppercase">
          xomia
        </small>
        <h3 className="relative mt-4 text-xl font-semibold leading-6">
          Sport Water
          <br />
          Resistance
          <br />
          Watch
        </h3>
        <a
          href="#"
          className="flex relative flex-col justify-center px-4 py-3.5 mt-9 text-xs font-medium text-white uppercase rounded-xl bg-zinc-800 max-md:mr-2.5"
        >
          Shop Now
        </a>
      </div>
      <div className="flex overflow-hidden relative flex-col items-start py-8 pr-16 pl-6 mt-4 w-full aspect-[1.437] max-md:px-5">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/587d5e822b95c1c44ac307422108871e377c7cc4?placeholderIfAbsent=true"
          alt="OKODo hero 11+ black"
          className="object-cover absolute inset-0 size-full"
        />
        <h3 className="relative text-2xl font-bold leading-7 text-white uppercase">
          OKODo
          <br />
          <span className="font-normal">hero 11+</span>
          <br />
          <span className="font-normal">black</span>
        </h3>
        <small className="relative mt-11 text-xs uppercase text-neutral-400 max-md:mt-10">
          from
        </small>
        <div className="relative mt-2.5 text-2xl leading-tight text-green-600">
          $169
        </div>
      </div>
    </aside>
  );
}
