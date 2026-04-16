import React from "react";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface BrandCardProps {
  name: string;
  logoUrl?: string;
  id: string;
}

export function BrandCard({ name, logoUrl, id }: BrandCardProps) {
  return (
    <Card className="group flex flex-col items-center justify-center p-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-purple-200 hover:scale-105 transition-all duration-300 bg-white cursor-pointer">
      <Link href={`/brands/${id}`}>
        <div className="w-full h-28 bg-slate-50/50 rounded-xl flex items-center justify-center p-4">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={`${name} logo`}
              className="object-contain max-h-full max-w-full"
            />
          ) : (
            <span className="font-bold text-lg text-gray-800 tracking-wide">
              {name}
            </span>
          )}
        </div>

        <div className="relative flex flex-col items-center justify-center h-12 mt-2 w-full">
          <span className="absolute text-base font-medium text-gray-800 transition-all duration-300 group-hover:-translate-y-2 group-hover:text-purple-600">
            {name}
          </span>
          <div className="absolute bottom-0 flex items-center gap-1 transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="text-xs text-purple-600 font-medium">
              View Products
            </span>
            <ArrowRight className="w-4 h-4 text-purple-600" />
          </div>
        </div>
      </Link>
    </Card>
  );
}
