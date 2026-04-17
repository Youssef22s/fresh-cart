import React from "react";
import { Tags } from "lucide-react";
import { BrandCard } from "./BrandCard";
import { getBrands } from "@/api/services/routes.services";
import Link from "next/link";

export default async function Brands() {
  const BRANDS = await getBrands();

  return (
    <section className="w-full min-h-screen bg-gray-50/30">
      <div className="w-full bg-linear-to-r from-violet-500 via-purple-500 to-purple-400 pt-10 pb-20 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs text-white/70 font-medium mb-6">
            <Link href={"/"}>Home</Link> <span className="mx-1">/</span>{" "}
            <span className="text-white">Brands</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl shadow-sm">
              <Tags className="w-8 h-8 text-white" />
            </div>

            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-white tracking-wide mb-1">
                Top Brands
              </h1>
              <p className="text-white/80 text-sm">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 mt-10 mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {BRANDS?.map((brand) => (
            <BrandCard
              key={brand._id}
              id={brand._id}
              name={brand.name}
              logoUrl={brand.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
