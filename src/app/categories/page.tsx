import { getCategories } from "@/api/services/routes.services";
import { CategoryCard } from "./CategoryCard";
import { Layers } from "lucide-react";
import Link from "next/link";

export default async function CategoriesPage() {
  const categories = await getCategories();
  console.log(categories);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#32cd66] text-white pt-10 pb-16 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm font-medium mb-8 text-white/90">
            <Link href={"/"}>Home</Link>{" "}
            <span className="mx-2 font-normal">/</span> Categories
          </div>

          <div className="flex items-center gap-5">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              <Layers className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-1">
                All Categories
              </h1>
              <p className="text-white/90 text-sm md:text-base">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 py-12">
          {categories?.map((category) => (
            <CategoryCard
              key={category._id}
              title={category.name}
              imageUrl={category.image}
              id={category._id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
