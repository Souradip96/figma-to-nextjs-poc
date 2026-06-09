"use client";
import React from "react";

export default function MembershipBanner() {
  return (
    <section className="flex overflow-hidden relative flex-col justify-center items-center px-16 py-10 mt-3 w-full leading-relaxed text-center rounded-2xl min-h-[107px] max-md:px-5 max-md:max-w-full">
      <img
        src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/137af90d1486ca574a319b71d787d1b59596a3a1?placeholderIfAbsent=true"
        alt="Membership background"
        className="object-cover absolute inset-0 size-full"
      />
      <div className="flex relative flex-wrap gap-2 items-center max-w-full w-[775px]">
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/90b5ef17e08344b3dcca61b663f7fe9c2c5a40ad?placeholderIfAbsent=true"
          alt="Membership icon"
          className="object-contain shrink-0 self-stretch aspect-square w-[30px]"
        />
        <div className="flex self-stretch my-auto text-lg">
          <span className="grow text-white">Member get</span>
          <span className="text-yellow-400 uppercase basis-auto">
            FREE SHIPPING*
          </span>
        </div>
        <div className="flex self-stretch my-auto text-white max-md:max-w-full">
          <span className="flex-auto text-lg">
            with no order minimum!. *Restriction apply
          </span>
          <a href="#" className="text-sm underline basis-auto">
            Try free 30-days trial!
          </a>
        </div>
      </div>
    </section>
  );
}
