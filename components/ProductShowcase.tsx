"use client";
import React from "react";

export default function ProductShowcase() {
  return (
    <section className="mt-4 max-md:max-w-full">
      <div className="flex gap-5 max-md:flex-col">
        <div className="w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex overflow-hidden relative flex-col grow items-start py-5 pr-16 pl-5 text-black aspect-[2.642] max-md:pr-5 max-md:mt-4">
            <img
              src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/03b34b3163ed4b50a40ce107e0a6f409c1d7d9dd?placeholderIfAbsent=true"
              alt="Sono Playgo 5"
              className="object-cover absolute inset-0 size-full"
            />
            <h3 className="relative text-base font-medium leading-5">
              Sono Playgo 5<br />
              from <span className="text-green-600">$569</span>
            </h3>
            <a href="#" className="relative mt-10 text-xs underline uppercase">
              Discover now
            </a>
          </div>
        </div>
        <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex overflow-hidden relative flex-col grow items-start py-6 pr-16 pl-5 text-white aspect-[2.642] max-md:pr-5 max-md:mt-4">
            <img
              src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9dc14c013a855fc3c1de75a26323a365389c4974?placeholderIfAbsent=true"
              alt="Logitek Bluetooth Keyboard"
              className="object-cover absolute inset-0 size-full"
            />
            <h3 className="relative text-base font-medium leading-5">
              Logitek Bluetooth
              <br />
              <span className="text-yellow-400">Keyboard</span>
            </h3>
            <p className="relative mt-8 text-xs leading-relaxed">
              Best for all device
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
