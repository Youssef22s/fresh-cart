import { Skeleton } from "@/components/ui/skeleton"; // Adjust path if needed based on your Shadcn setup

export default function specificProductLoader() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 w-full font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        <div className="flex flex-col gap-4">

          <Skeleton className="w-full aspect-4/3 lg:aspect-square rounded-2xl" />
          
          <div className="flex items-center gap-3">
            <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
            <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
            <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
            <Skeleton className="w-20 h-20 rounded-xl shrink-0" />
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8 border border-gray-100 rounded-2xl shadow-sm bg-white">
          
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>

          <Skeleton className="h-10 w-4/5 rounded-lg" />

          <Skeleton className="h-5 w-1/4 rounded-md" />

          <Skeleton className="h-8 w-1/3 rounded-lg" />

          <Skeleton className="h-32 w-full rounded-xl mt-2" />

          <div className="flex items-center gap-4 mt-2">
            <Skeleton className="h-12 w-full rounded-lg" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </div>
          
        </div>

      </div>
    </div>
  );
}