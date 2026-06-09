"use client";
import React from "react";

export default function SideAds() {
  const adImages = [
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/d4011606214dbdaa9f2ca622749dd5fc03666548?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/070eaf46659e1b15cc3700d442f08a3b2b793330?placeholderIfAbsent=true",
    "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/2d01f26bbdc1c6abd9fa3ad31ecb00d22efae7c3?placeholderIfAbsent=true",
  ];

  return (
    <aside className="grow mt-8 max-md:mt-10 space-y-3">
      {adImages.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Advertisement ${index + 1}`}
          className="object-contain w-full rounded-xl aspect-[1.67]"
        />
      ))}
    </aside>
  );
}
