"use client";
import React from "react";
import Header from "./Header";
import Navigation from "./Navigation";
import SearchSection from "./SearchSection";
import CategorySidebar from "./CategorySidebar";
import HeroBanner from "./HeroBanner";
import ProductShowcase from "./ProductShowcase";
import SideProducts from "./SideProducts";
import FeaturedBrands from "./FeaturedBrands";
import TopCategories from "./TopCategories";
import DealsOfTheDay from "./DealsOfTheDay";
import SideAds from "./SideAds";
import MembershipBanner from "./MembershipBanner";
import ProductTabs from "./ProductTabs";
import BrandNewProducts from "./BrandNewProducts";
import CategorySection from "./CategorySection";
import CategoryGrid from "./CategoryGrid";
import PromoBanners from "./PromoBanners";
import RecentlyViewed from "./RecentlyViewed";
import Footer from "./Footer";

export default function EcommerceHomepage() {
  const cellphoneCategories = [
    {
      name: "iPhone (iOS)",
      items: "74 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4eb5af7cb5a3fdb135c247e113f16e21e814e947?placeholderIfAbsent=true",
    },
    {
      name: "Android",
      items: "35 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9de4f36f42078a6720172baea4d9cf37a4ff1f83?placeholderIfAbsent=true",
    },
    {
      name: "5G Support",
      items: "12 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/064179b8c704137d6d3ee1b6b05ff3354c9a2fbf?placeholderIfAbsent=true",
    },
    {
      name: "Gaming",
      items: "9 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/2f6f4c2d4342db0e85ef23ba7fad61629b55ab82?placeholderIfAbsent=true",
    },
    {
      name: "Xiaomi",
      items: "52 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/991c2f92560983556011591e45f1aad02e564ca8?placeholderIfAbsent=true",
    },
    {
      name: "Accessories",
      items: "29 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e759e6990eeee7f175043e4c6bd05ee9e32da9a4?placeholderIfAbsent=true",
    },
  ];

  const laptopCategories = [
    {
      name: "Macbook",
      items: "74 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/fc3484831dcad63f598592ebbb295bd79b459023?placeholderIfAbsent=true",
    },
    {
      name: "Gaming PC",
      items: "5 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/bb13b5ab44a17da9044ea4ed9acc83a595f11be0?placeholderIfAbsent=true",
    },
    {
      name: "Laptop Office",
      items: "22 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/22c0cf673b98192573bd51dd0866986d0c74e1ec?placeholderIfAbsent=true",
    },
    {
      name: "Laptop 15''",
      items: "55 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0798195d8dbc7c6464efbb1bfe27f0988538095f?placeholderIfAbsent=true",
    },
    {
      name: "M1 2023",
      items: "32 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/bb98e4845ca51f8a3724fe8817f3fad72bdea1bc?placeholderIfAbsent=true",
    },
    {
      name: "Secondhand",
      items: "16 Items",
      icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/b8467081b10d26ac0c2bc3865eb67748aeb0bd77?placeholderIfAbsent=true",
    },
  ];

  const audioCategories = [
    {
      name: "Speaker",
      items: "12 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0f9fec6fab7645e8c86950e3a3e889943e565041?placeholderIfAbsent=true",
    },
    {
      name: "DSLR Camera",
      items: "9 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/017f1e87bc1969a6f4dedf5b6714ebaf70cb703d?placeholderIfAbsent=true",
    },
    {
      name: "Earbuds",
      items: "5 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0ae3901d00ea2c0b8d8c74fce537ded49bd71b5b?placeholderIfAbsent=true",
    },
    {
      name: "Microphone",
      items: "12 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9322ebb5d3cae5e9830b65dce4abab9659c1f909?placeholderIfAbsent=true",
    },
  ];

  const gamingCategories = [
    {
      name: "Monitors",
      items: "28 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/58b1ed7b63dbf6964edbe082e01e261a81ba8c97?placeholderIfAbsent=true",
    },
    {
      name: "Chair",
      items: "12 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/ed933c87016878ab5d1c537d9373bab362851b52?placeholderIfAbsent=true",
    },
    {
      name: "Controller",
      items: "9 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/24a54c1f87c30312a89a25afaccea14918f860e0?placeholderIfAbsent=true",
    },
    {
      name: "Keyboards",
      items: "30 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9e995f6f07bb61cc46bec4988afb65e9373651d2?placeholderIfAbsent=true",
    },
  ];

  const officeCategories = [
    {
      name: "Printers",
      items: "9 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/a43573c569cd0f0394e1a9635475e97f94f3af7f?placeholderIfAbsent=true",
    },
    {
      name: "Network",
      items: "90 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/09f8c6146b2da68b53a09c033fba0a4cd08c1e5f?placeholderIfAbsent=true",
    },
    {
      name: "Security",
      items: "12 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/819eb0388de62ea8a6ad74be905e64eb3a5f26ab?placeholderIfAbsent=true",
    },
    {
      name: "Projectors",
      items: "12 Items",
      image:
        "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/cc933d52cd9a18b15c651cd50cc992ef9c614882?placeholderIfAbsent=true",
    },
  ];

  return (
    <main className="flex flex-col">
      <div className="px-8 py-5 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
        <Header />
        <Navigation />
      </div>

      <SearchSection />

      <div className="mt-5 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[24%] max-md:ml-0 max-md:w-full">
            <CategorySidebar />
          </div>
          <div className="ml-5 w-[51%] max-md:ml-0 max-md:w-full">
            <HeroBanner />
            <ProductShowcase />
          </div>
          <div className="ml-5 w-[24%] max-md:ml-0 max-md:w-full">
            <SideProducts />
          </div>
        </div>
      </div>

      <div className="mt-4 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <FeaturedBrands />
          </div>
          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <TopCategories />
          </div>
        </div>
      </div>

      <div className="max-md:mr-1.5 max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[77%] max-md:ml-0 max-md:w-full">
            <DealsOfTheDay />
          </div>
          <div className="ml-5 w-[23%] max-md:ml-0 max-md:w-full">
            <SideAds />
          </div>
        </div>
      </div>

      <MembershipBanner />
      <ProductTabs />
      <BrandNewProducts />

      <CategorySection
        title="top cellphones & tablets"
        heroImage="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9ea7788f0cf70b26c1fcb48f76353d0e75e133ae?placeholderIfAbsent=true"
        heroTitle="redmi note 12 Pro+ 5g"
        heroSubtitle="Rise to the challenge"
        categories={cellphoneCategories}
        productSlider="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e0bce09c5f251e314857e043e9c2ac9afdb1ded8?placeholderIfAbsent=true"
      />

      <CategorySection
        title="Best Laptops & Computers"
        heroImage="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/6ef42c8e7b343cdb4cd083ea3da30b762f1c45ca?placeholderIfAbsent=true"
        heroTitle="Mobok 2 superchard by M2"
        heroSubtitle="Start from $1,199"
        categories={laptopCategories}
        productSlider="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/95018e5a68b5bafc69980842ed16299eb5d02237?placeholderIfAbsent=true"
      />

      <div className="mt-4 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title="Audios & Cameras"
              heroImage="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/7688c38e610c67ed909bd484893927fdd4c0da03?placeholderIfAbsent=true"
              heroTitle="Best Speaker 2023"
              categories={audioCategories}
            />
          </div>
          <div className="ml-5 w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title="gaming"
              heroImage="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e1042f24a5ad8ca474a8b37ad3d3d58a5821f860?placeholderIfAbsent=true"
              heroTitle="wireless rgb gaming mouse"
              categories={gamingCategories}
            />
          </div>
          <div className="ml-5 w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title="office equipments"
              heroImage="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/10d01f3a9d7cd1aaf0ae581dbd606a3f8f369321?placeholderIfAbsent=true"
              heroTitle="Home Thearther 4k Laser Projector"
              categories={officeCategories}
            />
          </div>
        </div>
      </div>

      <PromoBanners />
      <RecentlyViewed />
      <Footer />
    </main>
  );
}
