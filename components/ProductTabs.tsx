"use client";
import React, { useState } from "react";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Best seller");
  const tabs = ["Best seller", "New in", "popular"];

  return (
    <section className="px-9 pt-9 pb-16 mt-4 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
      <div className="flex flex-wrap gap-5 justify-between w-full max-md:mr-1.5 max-md:max-w-full">
        <div className="flex gap-10 self-start text-lg text-center text-black uppercase">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`basis-auto ${
                activeTab === tab ? "font-semibold" : ""
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <a href="#" className="text-sm text-right text-stone-500">
          View All
        </a>
      </div>

      <div className="mt-8 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[22%] max-md:ml-0 max-md:w-full">
            <div className="self-stretch my-auto w-full max-md:mt-10">
              <div className="flex gap-5 justify-between">
                <button className="flex flex-col justify-center px-4 py-7 my-auto text-xs leading-3 text-black whitespace-nowrap rounded-md bg-slate-100">
                  prev
                </button>
                <div className="flex flex-col">
                  <div className="flex flex-col justify-center py-px border-b border-neutral-400 border-opacity-10">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/be40df1a65f8e17ae37363e74431fdbd7a977583?placeholderIfAbsent=true"
                      alt="BOSO 2 Wireless On Ear Headphone"
                      className="object-contain z-10 -mt-2.5 w-48 aspect-[0.92]"
                    />
                  </div>
                  <span className="self-center mt-5 text-sm text-stone-500">
                    (152)
                  </span>
                  <h3 className="mt-3.5 text-sm font-bold leading-4 text-black">
                    BOSO 2 Wireless On Ear
                    <br />
                    Headphone
                  </h3>
                  <span className="self-start mt-5 text-lg font-semibold leading-tight text-black">
                    $359.00
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-start pr-3.5 pl-14 mt-6 w-full max-md:pl-5">
                <div className="flex gap-2.5 text-xs">
                  <div className="flex flex-col">
                    <div className="flex shrink-0 bg-green-600 rounded-md h-[21px]"></div>
                    <div className="flex gap-1 self-start mt-3.5">
                      <span className="font-black leading-none text-green-600">
                        ✓
                      </span>
                      <span className="leading-relaxed text-black">
                        In stock
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 self-start bg-red-600 rounded-md h-[21px] w-[72px]"></div>
                </div>
                <div className="flex gap-1 mt-3">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/8c84f8ffa13c09e6d3a56c9d0ef91b29cb0d6b22?placeholderIfAbsent=true"
                    alt="Color option"
                    className="object-contain shrink-0 w-10 rounded-md aspect-square"
                  />
                  <img
                    src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/efe40461ea6b8fe034812bb28b62c375e8d2cc72?placeholderIfAbsent=true"
                    alt="Color option"
                    className="object-contain shrink-0 w-10 rounded-md aspect-square"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="ml-5 w-[38%] max-md:ml-0 max-md:w-full">
            <div className="grow max-md:mt-4 max-md:max-w-full">
              <div className="flex gap-5 max-md:flex-col">
                <div className="w-6/12 max-md:ml-0 max-md:w-full">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/21a7ebd16489137eed3736425ec0859d694eb1e3?placeholderIfAbsent=true"
                    alt="Product showcase"
                    className="object-contain w-full rounded-xl aspect-[0.47]"
                  />
                </div>
                <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/dc350c8da1fe2b863590126427a11de331fbf2b5?placeholderIfAbsent=true"
                    alt="Product showcase"
                    className="object-contain grow w-full rounded-xl aspect-[0.46]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="ml-5 w-[41%] max-md:ml-0 max-md:w-full">
            <div className="flex flex-wrap gap-3 max-md:mt-4 max-md:max-w-full">
              <div className="flex flex-col items-start self-start mt-7">
                <div className="flex flex-col justify-center self-stretch py-px border-b border-neutral-400 border-opacity-10 max-md:mr-1">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/789e5b770f8cd34bff07b9148a495f9c287c24d1?placeholderIfAbsent=true"
                    alt="Opplo Watch Series 8"
                    className="object-contain z-10 -mt-2.5 w-48 aspect-[0.92]"
                  />
                </div>
                <h3 className="self-stretch mt-6 text-sm font-bold leading-4 text-black">
                  Opplo Watch Series 8 GPS +<br />
                  Cellular Stainless Steel Case
                  <br />
                  with Milanese Loop
                </h3>
                <span className="mt-5 text-lg font-semibold leading-tight text-black">
                  $979.00 - $1,259.00
                </span>
                <div className="flex shrink-0 mt-6 w-24 rounded-md bg-neutral-800 h-[21px]"></div>
                <span className="mt-3.5 text-xs leading-relaxed text-black uppercase">
                  PRE - ORDER
                </span>
              </div>
              <img
                src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/1a29c7224886f08341ee623411a07e7f9d2df26f?placeholderIfAbsent=true"
                alt="Product showcase"
                className="object-contain w-full rounded-xl aspect-[0.49]"
              />
              <button className="flex flex-col justify-center items-start px-5 py-7 my-auto text-xs leading-3 text-black whitespace-nowrap rounded-md bg-slate-100">
                next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
