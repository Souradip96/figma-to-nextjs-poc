"use client";
import React from "react";

export default function PromoBanners() {
  return (
    <section className="mt-4 w-full max-md:max-w-full">
      <div className="flex gap-5 max-md:flex-col">
        <div className="w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex overflow-hidden relative flex-col grow items-end px-20 py-12 min-h-[180px] max-md:px-5 max-md:mt-2 max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/08112b90b6276d79f5f7a45edad565caeda91b91?placeholderIfAbsent=true"
              alt="10% Back promotion"
              className="object-cover absolute inset-0 size-full"
            />
            <h3 className="relative text-4xl font-bold leading-tight text-yellow-400">
              10% Back
            </h3>
            <p className="relative mt-6 mr-8 text-sm leading-5 text-white max-md:mr-2.5">
              Earn 10% Cash back on
              <br />
              Swootech. <span className="underline">Learn How</span>
            </p>
          </div>
        </div>
        <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
          <div className="flex overflow-hidden relative flex-col items-start py-9 pr-20 pl-10 w-full min-h-[180px] max-md:px-5 max-md:mt-2 max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/44db3cccf34a3ed06ea4524f1844ed835baaf083?placeholderIfAbsent=true"
              alt="Download our app"
              className="object-cover absolute inset-0 size-full"
            />
            <div className="flex relative gap-5 justify-between max-w-full w-[363px]">
              <h3 className="text-2xl font-medium leading-7 text-white">
                Download
                <br />
                our app
              </h3>
              <p className="text-xs leading-5 text-stone-300">
                Enter your phone number and we'll
                <br />
                send you a download link.
              </p>
            </div>
            <div className="flex relative gap-5 justify-between px-4 py-4 mt-4 max-w-full rounded-md bg-white bg-opacity-10 w-[298px]">
              <input
                type="tel"
                placeholder="(+xx) xxx..."
                className="text-sm text-neutral-400 bg-transparent border-none outline-none"
              />
              <button className="text-xs text-center text-green-500 uppercase">
                send link
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
