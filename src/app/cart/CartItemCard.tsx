"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check, Minus, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ItemType } from "@/api/types";
import RemoveProductButton from "./RmvProductBtn";
import QuantityControl from "./QuantityControl";



interface Props {
  product: ItemType;
}

export default function CartItemCard({ product }: Props) {
  const total = product.product.price * product.count;

  return (
    <Card className="border border-slate-200 shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
  <CardContent className="p-5 flex flex-col sm:flex-row gap-6">
    
    <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center">
      <img
        src={product.product.imageCover}
        alt={product.product.title}
        className="h-full w-full object-contain rounded-lg"
      />

      <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-white/90 text-[#1C8E47] font-medium shadow-sm">
        {product.product.category.name}
      </span>
    </div>

    <div className="flex flex-1 flex-col justify-between">
      
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug line-clamp-2">
            {product.product.title}
          </h3>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#1C8E47]">
              {product.price} EGP
            </span>
            <span className="text-xs text-slate-400">per unit</span>
          </div>
        </div>

        <Badge className="w-fit h-fit bg-green-100 text-[#1C8E47] text-xs px-2 py-1 rounded-full flex items-center gap-1 border-none">
          <Check size={12} strokeWidth={3} /> In Stock
        </Badge>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
        
        {/* <div className="flex items-center w-fit rounded-xl border border-slate-200 bg-slate-50 p-1 shadow-inner">
          <button className="flex h-9 w-9 items-center justify-center text-slate-500 hover:text-slate-700 transition">
            <Minus size={16} />
          </button>

          <span className="w-10 text-center text-sm font-semibold text-slate-900">
            {product.count}
          </span>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C8E47] text-white hover:bg-green-700 transition">
            <Plus size={16} />
          </button>
        </div> */}

        <QuantityControl productId={product.product._id} initialCount={product.count} />

        <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto">
          
          <div className="text-left sm:text-right">
            <p className="text-xs text-slate-400">Total</p>
            <p className="text-lg sm:text-xl font-bold text-slate-900">
              {product.price * product.count}
              <span className="text-sm font-medium text-slate-400 ml-1">
                EGP
              </span>
            </p>
          </div>

          <RemoveProductButton id={product.product._id}/>
        </div>
      </div>
    </div>
  </CardContent>
</Card>
  );
}