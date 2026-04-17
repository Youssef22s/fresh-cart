import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  imageUrl: string;
  id: string;
}

export function CategoryCard({ title, imageUrl, id }: CategoryCardProps) {
  return (
    <Link href={`/categories/${id}`}>
      <Card className="rounded-[1.5rem] border-2 border-gray-50 shadow-sm hover:border-green-200 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group bg-white transform hover:scale-[1.03]">
        <CardContent className="p-3 flex flex-col items-center gap-3 pb-5">
          <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#2C3E42] flex items-center justify-center">
            <img
              src={imageUrl}
              alt={title}
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="flex flex-col items-center gap-1 mt-1">
            <h3 className="font-bold text-gray-800 text-lg md:text-xl text-center group-hover:text-green-700 transition-colors duration-300">
              {title}
            </h3>

            <div className="flex items-center gap-1 text-green-600 text-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              View Subcategories <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
