import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { getAllCategories } from "@/api/services/routes.services";
import HomeSectionsError from "../homeSectionsError/HomeSectionsError";

export default async function CategoriesSection() {
  const allCategories = await getAllCategories();
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-7 bg-[#16a34a] rounded-sm"></div>
          <h2 className="text-[26px] font-bold text-[#1e293b]">
            Shop By <span className="text-[#16a34a]">Category</span>
          </h2>
        </div>

        <Link
          href="/categories"
          className="flex items-center gap-1 text-[#16a34a] hover:text-green-700 font-medium text-[15px] transition-colors"
        >
          View All Categories <ArrowRight size={18} />
        </Link>
      </div>
      {allCategories ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {(allCategories ?? []).map((category) => (
              <Link key={category._id} href={`/category/${category.slug}`}>
                <Card className="flex flex-col items-center justify-center px-6 border-none shadow-none hover:shadow-md duration-400 cursor-pointer rounded-xl bg-white h-full gap-4">
                  <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-50 shadow-inner">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span className="text-[15px] font-medium text-[#1e293b] text-center">
                    {category.name}
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <HomeSectionsError title={"Categories"} />
      )}
    </div>
  );
}
