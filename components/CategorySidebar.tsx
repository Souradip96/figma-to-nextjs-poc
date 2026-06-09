"use client";
import React from "react";

export default function CategorySidebar() {
  const categories = [
    "Laptops",
    "PC & Computers",
    "Cell Phones",
    "Tablets",
    "Gaming & VR",
    "Networking",
    "Cameras",
    "Sounds",
    "Office",
    "Storage, USB",
    "Accessories",
    "Clearance",
  ];

  return (
    <aside className="flex flex-col grow items-start px-14 py-7 w-full text-sm font-semibold text-black bg-white rounded-xl max-md:px-5 max-md:mt-4">
      <a href="#" className="text-sm font-bold text-red-600 uppercase">
        SALE 40% OFF
      </a>
      <nav className="mt-6 space-y-5">
        {categories.map((category, index) => (
          <a
            key={index}
            href="#"
            className="block hover:text-green-600 transition-colors"
          >
            {category}
          </a>
        ))}
      </nav>
    </aside>
  );
}
