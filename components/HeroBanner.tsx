"use client";
import React from "react";

export default function HeroBanner() {
  return (
    <section className="w-full max-md:mt-4 max-md:max-w-full">
      <div className="flex overflow-hidden relative flex-col items-start pt-12 pr-5 pb-5 pl-16 w-full text-xs text-white min-h-[310px] max-md:pl-5 max-md:max-w-full">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/428baae3bb3c5dffbfaf80c0fb41dcea3f26346f?placeholderIfAbsent=true"
          alt="Noise Cancelling Headphone"
          className="object-cover absolute inset-0 size-full"
        />
        <h1 className="relative text-3xl font-bold leading-9">
          Noise Cancelling
          <br />
          <span className="font-light">Headphone</span>
        </h1>
        <div className="relative mt-6 ml-6 max-md:ml-2.5">
          Boso Over-Ear Headphone
        </div>
        <div className="relative mt-2 ml-6 max-md:ml-2.5">
          Wifi, Voice Assistant,
        </div>
        <div className="relative mt-2 ml-6 max-md:ml-2.5">
          Low latency game mde
        </div>
        <button className="flex relative flex-col justify-center px-4 py-3.5 mt-11 font-medium text-black uppercase bg-white rounded-xl max-md:mt-10">
          buy now
        </button>
        <div className="flex relative gap-3 items-start self-end px-5 py-1 text-xs text-black bg-white rounded-3xl">
          <button className="leading-3">prev</button>
          <span className="text-sm text-center">3 / 3</span>
          <button className="leading-3">next</button>
        </div>
      </div>
    </section>
  );
}
