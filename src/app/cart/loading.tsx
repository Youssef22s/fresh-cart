import { ShoppingCart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LoadingCart() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] p-4 md:p-8 font-sans animate-pulse">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 h-4 w-32 bg-slate-200 rounded"></div>
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-200">
              <ShoppingCart size={24} className="text-slate-300" />
            </div>
            <div className="h-8 w-48 bg-slate-200 rounded"></div>
          </div>
          <div className="mt-2 h-4 w-32 bg-slate-200 rounded"></div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 flex flex-col gap-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-32 w-full bg-white border border-slate-100 rounded-xl shadow-sm"></div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <Card className="border-slate-200 shadow-sm rounded-2xl overflow-hidden sticky pt-0 top-8">
              <div className="bg-slate-300 p-4 h-16"></div>
              <CardContent className="p-5 space-y-6">
                <div className="h-16 w-full bg-slate-100 rounded-lg"></div>
                <div className="h-12 w-full bg-slate-200 rounded-xl"></div>
                <div className="flex justify-center gap-6 mt-6">
                  <div className="h-4 w-20 bg-slate-100 rounded"></div>
                  <div className="h-4 w-20 bg-slate-100 rounded"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}