import { Heart, RefreshCcw, Eye, Star, Plus } from "lucide-react";
import { ProductCardProps } from "./productCard.types";
import Link from "next/link";

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square p-6 flex items-center justify-center bg-white">
        <img
          src={product.imageCover}
          alt={product.title}
          className="w-full h-full object-contain"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-100 text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm">
            <Heart size={14} strokeWidth={2} />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-100 text-gray-500 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors shadow-sm">
            <RefreshCcw size={14} strokeWidth={2} />
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-gray-100 text-gray-500 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors shadow-sm">
            <Eye size={14} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="p-4 pt-2 flex flex-col grow border-t border-gray-50/50">
        <span className="text-[11px] text-gray-400 mb-1">
          {product.category.name}
        </span>

        <Link href={`/products/${product._id}`}>
          <h3 className="text-[15px] font-medium text-[#1e293b] mb-1.5 leading-tight">
            {product.title.split(" ", 4).join(" ")}
          </h3>
        </Link>
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex items-center gap-0.5">
            {/* Using an array of 5 to generate the stars */}
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                // Simple logic to fill stars based on rating number
                className={
                  i < Math.floor(product.ratingsAverage)
                    ? "fill-[#fbbf24] text-[#fbbf24]"
                    : "fill-gray-200 text-gray-200"
                }
              />
            ))}
          </div>
          <span className="text-[12px] text-gray-500 font-medium">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="text-md font-bold text-[#1e293b]">
            {product.priceAfterDiscount ? (
              <>
                {" "}
                <span className="text-green-600">
                  {product.priceAfterDiscount} EGP
                </span>{" "}
                <span className="line-through text-xs font-light text-gray-500">
                  {product.price} EGP
                </span>{" "}
              </>
            ) : (
              <span>{product.price} EGP</span>
            )}
          </span>

          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-[#16a34a] text-white hover:bg-[#15803d] transition-colors">
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
