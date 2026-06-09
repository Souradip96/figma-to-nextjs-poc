"use client";
import React, { useEffect, useState } from "react";
import type { Catalog, Category, Product } from "@/lib/advikosh";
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

const iconCats = (slice: Category[]) =>
  slice.map((c) => ({ name: c.name, items: `${c.count} Items`, icon: c.image }));
const gridCats = (slice: Category[]) =>
  slice.map((c) => ({ name: c.name, items: `${c.count} Items`, image: c.image }));

// Original demo data — used as a graceful fallback until the live catalog loads
// (or if the API is unreachable).
const FALLBACK_CELLPHONE = [
  { name: "iPhone (iOS)", items: "74 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/4eb5af7cb5a3fdb135c247e113f16e21e814e947?placeholderIfAbsent=true" },
  { name: "Android", items: "35 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9de4f36f42078a6720172baea4d9cf37a4ff1f83?placeholderIfAbsent=true" },
  { name: "5G Support", items: "12 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/064179b8c704137d6d3ee1b6b05ff3354c9a2fbf?placeholderIfAbsent=true" },
  { name: "Gaming", items: "9 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/2f6f4c2d4342db0e85ef23ba7fad61629b55ab82?placeholderIfAbsent=true" },
  { name: "Xiaomi", items: "52 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/991c2f92560983556011591e45f1aad02e564ca8?placeholderIfAbsent=true" },
  { name: "Accessories", items: "29 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e759e6990eeee7f175043e4c6bd05ee9e32da9a4?placeholderIfAbsent=true" },
];
const FALLBACK_LAPTOP = [
  { name: "Macbook", items: "74 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/fc3484831dcad63f598592ebbb295bd79b459023?placeholderIfAbsent=true" },
  { name: "Gaming PC", items: "5 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/bb13b5ab44a17da9044ea4ed9acc83a595f11be0?placeholderIfAbsent=true" },
  { name: "Laptop Office", items: "22 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/22c0cf673b98192573bd51dd0866986d0c74e1ec?placeholderIfAbsent=true" },
  { name: "Laptop 15''", items: "55 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0798195d8dbc7c6464efbb1bfe27f0988538095f?placeholderIfAbsent=true" },
  { name: "M1 2023", items: "32 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/bb98e4845ca51f8a3724fe8817f3fad72bdea1bc?placeholderIfAbsent=true" },
  { name: "Secondhand", items: "16 Items", icon: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/b8467081b10d26ac0c2bc3865eb67748aeb0bd77?placeholderIfAbsent=true" },
];
const FALLBACK_GRID = [
  { name: "Speaker", items: "12 Items", image: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0f9fec6fab7645e8c86950e3a3e889943e565041?placeholderIfAbsent=true" },
  { name: "DSLR Camera", items: "9 Items", image: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/017f1e87bc1969a6f4dedf5b6714ebaf70cb703d?placeholderIfAbsent=true" },
  { name: "Earbuds", items: "5 Items", image: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/0ae3901d00ea2c0b8d8c74fce537ded49bd71b5b?placeholderIfAbsent=true" },
  { name: "Microphone", items: "12 Items", image: "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9322ebb5d3cae5e9830b65dce4abab9659c1f909?placeholderIfAbsent=true" },
];

export default function EcommerceHomepage() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/catalog")
      .then((res) => res.json())
      .then((data: Catalog) => {
        if (!cancelled && Array.isArray(data.products) && data.products.length) {
          setCatalog(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const pool: Product[] = catalog?.products ?? [];
  const cats: Category[] = catalog?.categories ?? [];
  const byCat = catalog?.byCategory ?? {};
  const hasData = pool.length > 0 && cats.length >= 6;

  const catImages = (name?: string) =>
    (name && byCat[name] ? byCat[name] : []).map((p) => p.image).slice(0, 6);

  // Featured deal: prefer a discounted product with a real image gallery.
  const dealSource =
    pool.find((p) => p.discountPct && p.images.length > 1) ?? pool[0];

  // Distinct slices so each banner shows a different product.
  const heroProduct = pool[0]
    ? {
        name: pool[0].name,
        image: pool[0].image,
        price: pool[0].price,
        currency: pool[0].currency,
        description: pool[0].description,
      }
    : undefined;
  const sideProducts = pool.length >= 5 ? pool.slice(3, 5) : undefined;
  const sideAds = pool.length >= 8 ? pool.slice(5, 8) : undefined;
  const collections = cats.length
    ? cats.map((c) => ({ name: c.name, image: c.image, count: c.count }))
    : undefined;

  // Tabs for the "ProductTabs" section, sourced from top categories.
  const tabs = hasData
    ? [cats[0], cats[3] ?? cats[1], cats[2]]
        .filter(Boolean)
        .map((c) => ({
          label: c.name,
          products: (byCat[c.name] ?? []).slice(0, 5),
        }))
    : undefined;

  return (
    <main className="flex flex-col mx-auto w-full max-w-[1456px] px-4 py-4 max-md:px-3">
      <div className="px-8 py-5 w-full bg-white rounded-xl max-md:px-5 max-md:max-w-full">
        <Header />
        <Navigation categories={cats.length ? cats.map((c) => c.name) : undefined} />
      </div>

      <SearchSection
        categories={cats.length ? cats.map((c) => c.name) : undefined}
      />

      <div className="mt-5 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[24%] max-md:ml-0 max-md:w-full">
            <CategorySidebar
              categories={cats.length ? cats.map((c) => c.name) : undefined}
            />
          </div>
          <div className="ml-5 w-[51%] max-md:ml-0 max-md:w-full">
            <HeroBanner product={heroProduct} />
            <ProductShowcase
              products={pool.length >= 3 ? pool.slice(1, 3) : undefined}
            />
          </div>
          <div className="ml-5 w-[24%] max-md:ml-0 max-md:w-full">
            <SideProducts products={sideProducts} />
          </div>
        </div>
      </div>

      <div className="mt-4 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-6/12 max-md:ml-0 max-md:w-full">
            <FeaturedBrands collections={collections} />
          </div>
          <div className="ml-5 w-6/12 max-md:ml-0 max-md:w-full">
            <TopCategories
              categories={
                cats.length >= 4
                  ? cats.slice(0, 4).map((c) => ({ name: c.name, image: c.image }))
                  : undefined
              }
            />
          </div>
        </div>
      </div>

      <div className="max-md:mr-1.5 max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[77%] max-md:ml-0 max-md:w-full">
            <DealsOfTheDay
              deal={
                dealSource
                  ? {
                      name: dealSource.name,
                      images: dealSource.images,
                      price: dealSource.price,
                      currency: dealSource.currency,
                      compareAtPrice: dealSource.compareAtPrice,
                      description: dealSource.description,
                    }
                  : undefined
              }
            />
          </div>
          <div className="ml-5 w-[23%] max-md:ml-0 max-md:w-full">
            <SideAds products={sideAds} />
          </div>
        </div>
      </div>

      <MembershipBanner />
      <ProductTabs tabs={tabs} />
      <BrandNewProducts
        products={pool.length >= 12 ? pool.slice(8, 12) : undefined}
      />

      <CategorySection
        title={hasData ? `Top ${cats[0].name}` : "top cellphones & tablets"}
        heroImage={
          hasData
            ? cats[0].image
            : "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/9ea7788f0cf70b26c1fcb48f76353d0e75e133ae?placeholderIfAbsent=true"
        }
        heroTitle={hasData ? cats[0].name : "redmi note 12 Pro+ 5g"}
        heroSubtitle={
          hasData ? `${cats[0].count} products in stock` : "Rise to the challenge"
        }
        categories={hasData ? iconCats(cats.slice(0, 6)) : FALLBACK_CELLPHONE}
        productSlider="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e0bce09c5f251e314857e043e9c2ac9afdb1ded8?placeholderIfAbsent=true"
        sliderImages={hasData ? catImages(cats[0].name) : undefined}
      />

      <CategorySection
        title={hasData ? `Best ${cats[2].name}` : "Best Laptops & Computers"}
        heroImage={
          hasData
            ? cats[2].image
            : "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/6ef42c8e7b343cdb4cd083ea3da30b762f1c45ca?placeholderIfAbsent=true"
        }
        heroTitle={hasData ? cats[2].name : "Mobok 2 superchard by M2"}
        heroSubtitle={
          hasData ? `${cats[2].count} products in stock` : "Start from $1,199"
        }
        categories={hasData ? iconCats(cats.slice(2, 8)) : FALLBACK_LAPTOP}
        productSlider="https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/95018e5a68b5bafc69980842ed16299eb5d02237?placeholderIfAbsent=true"
        sliderImages={hasData ? catImages(cats[2].name) : undefined}
      />

      <div className="mt-4 w-full max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title={hasData ? cats[0].name : "Audios & Cameras"}
              heroImage={
                hasData
                  ? cats[0].image
                  : "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/7688c38e610c67ed909bd484893927fdd4c0da03?placeholderIfAbsent=true"
              }
              heroTitle={hasData ? `Best of ${cats[0].name}` : "Best Speaker 2023"}
              categories={hasData ? gridCats(cats.slice(0, 4)) : FALLBACK_GRID}
            />
          </div>
          <div className="ml-5 w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title={hasData ? cats[3].name : "gaming"}
              heroImage={
                hasData
                  ? cats[3].image
                  : "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/e1042f24a5ad8ca474a8b37ad3d3d58a5821f860?placeholderIfAbsent=true"
              }
              heroTitle={
                hasData ? `Best of ${cats[3].name}` : "wireless rgb gaming mouse"
              }
              categories={hasData ? gridCats(cats.slice(2, 6)) : FALLBACK_GRID}
            />
          </div>
          <div className="ml-5 w-[33%] max-md:ml-0 max-md:w-full">
            <CategoryGrid
              title={hasData ? cats[5].name : "office equipments"}
              heroImage={
                hasData
                  ? cats[5].image
                  : "https://api.builder.io/api/v1/image/assets/49214ac740204691801521086849c855/10d01f3a9d7cd1aaf0ae581dbd606a3f8f369321?placeholderIfAbsent=true"
              }
              heroTitle={
                hasData
                  ? `Best of ${cats[5].name}`
                  : "Home Thearther 4k Laser Projector"
              }
              categories={hasData ? gridCats(cats.slice(4, 8)) : FALLBACK_GRID}
            />
          </div>
        </div>
      </div>

      <PromoBanners />
      <RecentlyViewed
        products={pool.length >= 16 ? pool.slice(12, 16) : undefined}
      />
      <Footer />
    </main>
  );
}
