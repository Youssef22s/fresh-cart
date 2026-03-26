import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function CategoriesSectionLoader() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-sans w-full">

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-7 bg-[#16a34a] rounded-sm shrink-0"></div>
          <Skeleton className="h-8 w-48 rounded-lg" />
        </div>
        <Skeleton className="h-5 w-32 rounded-md hidden sm:block" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card
            key={index}
            className="flex flex-col items-center justify-center px-6 border-none shadow-none rounded-xl bg-white h-full gap-4"
          >
            <Skeleton className="w-20 h-20 md:w-24 md:h-24 rounded-full shrink-0" />
            <Skeleton className="h-4 w-20 rounded-md" />
          </Card>
        ))}
      </div>
    </div>
  );
}
