"use client";
import React, { useEffect, useRef, useState } from "react";

const HOME_LINKS = ["Marketplace", "Electronics", "Fashion Store", "Single Product"];
const PAGE_LINKS = ["About Us", "Contact", "FAQ", "Blog", "Track Your Order", "Wishlist"];

export default function Navigation({
  categories,
}: {
  categories?: string[];
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const toggle = (name: string) =>
    setOpenMenu((cur) => (cur === name ? null : name));

  const productLinks =
    categories && categories.length
      ? categories
      : ["Earrings", "Necklaces", "Rings", "Pendants", "Bracelets"];

  const Menu = ({
    name,
    label,
    items,
  }: {
    name: string;
    label: string;
    items: string[];
  }) => (
    <div className="flex relative gap-2 self-stretch my-auto">
      <button
        onClick={() => toggle(name)}
        className="flex gap-2 items-center text-sm font-bold"
        aria-expanded={openMenu === name}
      >
        {label}
        <span
          className={`text-xs font-black leading-none transition-transform ${
            openMenu === name ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>
      {openMenu === name && (
        <div className="absolute left-0 top-full z-50 mt-3 py-2 w-56 bg-white rounded-xl border shadow-xl border-zinc-100">
          {items.map((item) => (
            <a
              key={item}
              href="#"
              onClick={() => setOpenMenu(null)}
              className="block px-4 py-2 text-sm text-black normal-case transition-colors hover:bg-green-50 hover:text-green-600"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <nav className="flex flex-wrap gap-5 justify-between mt-8 w-full max-md:max-w-full">
      <div
        ref={navRef}
        className="flex flex-wrap gap-8 items-center self-start text-black uppercase max-md:gap-4 max-md:max-w-full"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/414326919c0bd13e59b9ed45948b526350843f90?placeholderIfAbsent=true"
          alt="Swoo Logo"
          className="object-contain shrink-0 self-stretch max-w-full aspect-[4.03] w-[161px]"
        />
        <Menu name="homes" label="Homes" items={HOME_LINKS} />
        <Menu name="pages" label="Pages" items={PAGE_LINKS} />
        <Menu name="products" label="Products" items={productLinks} />
        <a href="#" className="self-stretch my-auto text-sm font-bold">
          Contact
        </a>
      </div>
      <div className="flex flex-wrap gap-10 max-md:gap-5">
        <div className="flex flex-auto gap-3.5 self-start uppercase">
          <div className="flex shrink-0 w-10 h-10 bg-violet-100 rounded-3xl"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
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
