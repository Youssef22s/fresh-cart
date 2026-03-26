import { getRelatedProducts, getSpecificProduct } from "@/api/services/routes.services";
import ProductCard from "@/app/_components/productCard/ProductCard";
import {
  Home,
  ChevronRight,
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  Heart,
  Share2,
  Truck,
  RotateCcw,
  ShieldCheck,
  Check,
  ChevronLeft,
  RefreshCcw,
  Eye,
} from "lucide-react";
import Link from "next/link";

export default async function specificProductDetails({
  params,
}: {
  params: Promise<{ _id: string }>;
}) {
  const id = (await params)._id;
  const specificProduct = await getSpecificProduct(id);
  const relatedProducts = await getRelatedProducts(specificProduct?.category._id ?? "");
  console.log("specificProduct:", specificProduct);

  return (
    <div className="w-full font-sans pb-20">
      {/* --- Breadcrumbs --- */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-2 text-[13px] text-gray-500">
        <Home size={14} />
        <ChevronRight size={14} />
        <span className="hover:text-gray-900 cursor-pointer">Electronics</span>
        <ChevronRight size={14} />
        <span className="hover:text-gray-900 cursor-pointer">Video Games</span>
        <ChevronRight size={14} />
        <span className="text-gray-900 font-medium">
          {specificProduct?.title}
        </span>
      </div>

      {/* --- Top Section: Image & Info --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        {/* Left Column: Image Gallery (5 cols on large screens) */}
        <div className="lg:col-span-3 w-full">
          <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm flex flex-col gap-6">
            {/* --- Main Image --- */}
            <div className="w-full aspect-square flex items-center justify-center">
              <img
                src={specificProduct?.imageCover}
                alt={specificProduct?.title || "Product Image"}
                className="w-full h-full object-contain"
              />
            </div>

            {/* --- Thumbnails --- */}
            <div className="flex items-center gap-3 overflow-x-auto py-2 snap-x">
              {specificProduct?.images?.map((image, index) => (
                <button
                  key={index}
                  className="shrink-0 w-20 h-20 border border-gray-200 hover:border-green-600 rounded-xl overflow-hidden p-2 bg-white flex items-center justify-center transition-all duration-200 cursor-pointer snap-start hover:scale-105"
                >
                  <img
                    src={image}
                    alt={`${specificProduct?.title} - thumbnail ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Product Details (7 cols on large screens) */}
        <div className="lg:col-span-9 flex flex-col border border-gray-200 rounded-2xl p-5">
          {/* Tags */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-[#f0fdf4] text-[#16a34a] text-[12px] font-medium rounded-xl">
              {specificProduct?.category.name}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[12px] font-medium rounded-xl">
              {specificProduct?.brand.name}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-[28px] font-bold text-[#1e293b] leading-tight mb-3">
            {specificProduct?.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {/* Using an array of 5 to generate the stars */}
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  // Simple logic to fill stars based on rating number
                  className={
                    i < Math.floor(specificProduct?.ratingsAverage ?? 0)
                      ? "fill-[#fbbf24] text-[#fbbf24]"
                      : "fill-gray-200 text-gray-200"
                  }
                />
              ))}
            </div>
            <span className="text-[12px] text-gray-500 font-medium">
              {specificProduct?.ratingsAverage} (
              {specificProduct?.ratingsQuantity})
            </span>
          </div>

          {/* Price */}
          <div className="text-[32px] font-extrabold text-[#1e293b] mb-3 ">
            {specificProduct?.priceAfterDiscount ? (
              <div className="flex items-center gap-3">
                <span>{specificProduct?.priceAfterDiscount} EGP</span>
                <span className="line-through text-base font-light text-gray-400">
                  {specificProduct?.price} EGP
                </span>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-500  rounded-xl w-max">
                  <span className="text-white text-[12px]">
                    save{" "}
                    {Math.floor(
                      (specificProduct?.priceAfterDiscount /
                        specificProduct?.price) *
                        100
                    )}
                    %
                  </span>
                </div>
              </div>
            ) : (
              <span>{specificProduct?.price} EGP</span>
            )}
          </div>

          {/* Stock Status */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f0fdf4] border border-[#dcfce7] rounded-xl w-max mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#16a34a]"></div>
            <span className="text-[#16a34a] text-[12px] font-bold">
              In Stock
            </span>
          </div>

          {/* Description */}
          <p className="text-[14px] text-[#64748b] leading-relaxed mb-6">
            {specificProduct?.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex flex-col gap-2">
              <span className="text-[13px] text-[#1e293b] font-medium">
                Quantity
              </span>
              <div className="flex items-center border border-gray-200 rounded-lg w-30 h-10">
                <button className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
                  <Minus size={16} />
                </button>
                <div className="flex-1 flex items-center justify-center text-[14px] font-medium text-[#1e293b] border-x border-gray-200 h-full">
                  1
                </div>
                <button className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>
            <span className="text-[13px] text-gray-500 mt-6">
              {specificProduct?.quantity} available
            </span>
          </div>

          {/* Total Price Box */}
          <div className="bg-[#f8fafc] rounded-xl p-4 flex items-center justify-between mb-6">
            <span className="text-[14px] text-gray-500 font-medium">
              Total Price:
            </span>
            <span className="text-[32px] font-bold text-[#16a34a]">
              {specificProduct?.price} EGP
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-4">
            <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-[#16a34a] text-white rounded-lg font-semibold hover:bg-[#15803d] transition-colors">
              <ShoppingCart size={18} />
              Add to Cart
            </button>
            <button className="flex-1 h-12 flex items-center justify-center gap-2 bg-[#0f172a] text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors">
              <Zap size={18} />
              Buy Now
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex items-center gap-3 mb-8">
            <button className="flex-1 h-11 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors text-[14px]">
              <Heart size={16} />
              Add to Wishlist
            </button>
            <button className="w-11 h-11 flex items-center justify-center border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
              <Share2 size={16} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#f0fdf4] text-[#16a34a] shrink-0">
                <Truck size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-[#1e293b]">
                  Free Delivery
                </span>
                <span className="text-[11px] text-gray-500">
                  Orders over 550
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#f0fdf4] text-[#16a34a] shrink-0">
                <RotateCcw size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-[#1e293b]">
                  30 Days Return
                </span>
                <span className="text-[11px] text-gray-500">Money back</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#f0fdf4] text-[#16a34a] shrink-0">
                <ShieldCheck size={16} />
              </div>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-[#1e293b]">
                  Secure Payment
                </span>
                <span className="text-[11px] text-gray-500">
                  100% Protected
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Tabs Section --- */}
      <div className="max-w-7xl mx-auto px-6 mb-16 border border-gray-200 rounded-2xl p-5">
        {/* Tab Headers */}
        <div className="flex items-center gap-8 border-b border-gray-200 mb-8">
          <button className="flex items-center gap-2 pb-4 border-b-2 border-[#16a34a] text-[#16a34a] font-semibold text-[15px]">
            <span className="w-4 h-4 rounded-sm bg-[#16a34a] text-white flex items-center justify-center">
              <Check size={12} />
            </span>
            Product Details
          </button>
          <button className="flex items-center gap-2 pb-4 border-b-2 border-transparent text-gray-500 hover:text-gray-800 font-medium text-[15px]">
            <Star size={16} />
            Reviews (4)
          </button>
          <button className="flex items-center gap-2 pb-4 border-b-2 border-transparent text-gray-500 hover:text-gray-800 font-medium text-[15px]">
            <Truck size={16} />
            Shipping & Returns
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex flex-col gap-6">
          <h3 className="text-[18px] font-bold text-[#1e293b]">
            About this Product
          </h3>
          <p className="text-[14px] text-[#64748b] leading-relaxed">
            {specificProduct?.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            {/* Product Information Table */}
            <div className="bg-[#f8fafc] rounded-xl p-4">
              <h4 className="text-[15px] font-bold text-[#1e293b] mb-4">
                Product Information
              </h4>
              <div className="flex flex-col gap-3 text-[14px]">
                <div className="flex justify-between ">
                  <span className="text-gray-500">Category</span>
                  <span className="font-semibold text-[#1e293b]">
                    {specificProduct?.category.name}
                  </span>
                </div>
                <div className="flex justify-between ">
                  <span className="text-gray-500">Subcategory</span>
                  <span className="font-semibold text-[#1e293b]">
                    {specificProduct?.subcategory.map((sub) => (
                      <span key={sub._id}>{sub.name}</span>
                    ))}
                  </span>
                </div>
                <div className="flex justify-between ">
                  <span className="text-gray-500">Brand</span>
                  <span className="font-semibold text-[#1e293b]">{specificProduct?.brand.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Items Sold</span>
                  <span className="font-semibold text-[#1e293b]">
                    {specificProduct?.sold}+ sold
                  </span>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-[#f8fafc] rounded-xl p-4">
              <h4 className="text-[15px] font-bold text-[#1e293b] mb-4">
                Key Features
              </h4>
              <ul className="flex flex-col gap-3 text-[14px] text-[#64748b]">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#16a34a]" /> Premium Quality
                  Product
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#16a34a]" /> 100% Authentic
                  Guarantee
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#16a34a]" /> Fast & Secure
                  Packaging
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#16a34a]" /> Quality Tested
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* --- You May Also Like Section --- */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-7 bg-[#16a34a] rounded-sm"></div>
            <h2 className="text-[26px] font-bold text-[#1e293b]">
              You May Also <span className="text-[#16a34a]">Like</span>
            </h2>
          </div>
          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#16a34a] hover:text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-[#16a34a] hover:text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

          {relatedProducts?.map((product) => (
              <ProductCard product={product} key={product._id} />
          ))}

        </div>
      </div>
    </div>
  );
}
