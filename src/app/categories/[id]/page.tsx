import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Folder } from "lucide-react";
import {
  getSpecificCategory,
  getSubForSpecificCategory,
} from "@/api/services/routes.services";
import Link from "next/link";

interface CategoryPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params;
  const subCat = await getSubForSpecificCategory(id);
  const cat = await getSpecificCategory(id);
  return (
    <div className="min-h-screen bg-gray-50/50 pb-12">
      <div className="bg-linear-to-r from-green-500 to-green-400 text-white pt-8 pb-12 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-sm font-medium text-white/80 mb-8 tracking-wide">
            <Link href={"/"}>Home</Link> /{" "}
            <Link href={"/categories"}>Categories</Link> /{" "}
            <span className="text-white">{cat?.name}</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="bg-white/20 p-2 rounded-2xl backdrop-blur-sm">
              <img
                src={cat?.image}
                alt={`${cat?.name} icon`}
                className="w-14 h-14 object-cover rounded-xl bg-white"
              />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-1">
                {cat?.name}
              </h1>
              <p className="text-green-50 font-medium">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-8">
        <button className=" gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium mb-8">
          <Link href={"/categories"} className="flex items-center">
            <ArrowLeft className="w-4 h-4" />
            Back to Categories
          </Link>
        </button>

        <h2 className="text-lg font-bold text-gray-900 mb-6">
          {subCat?.length} Subcategories in {cat?.name}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {subCat?.map((sub) => (
            <Card
              key={sub._id}
              className="rounded-2xl shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 cursor-pointer group"
            >
              <CardContent className="p-5 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                  <Folder className="w-6 h-6 text-green-600 fill-green-600" />
                </div>

                <h3 className="font-bold text-gray-800 text-base">
                  {sub.name}
                </h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
