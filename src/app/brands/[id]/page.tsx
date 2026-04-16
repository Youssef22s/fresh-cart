import { Filter, X, Tag } from "lucide-react";
import ProductCard from "@/app/_components/productCard/ProductCard";
import {
  getBrandDetails,
  getBrandProducts,
} from "@/api/services/routes.services";

interface BrandPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { id } = await params;

  const [brand, products] = await Promise.all([
    getBrandDetails(id),
    getBrandProducts(id),
  ]);

  return (
    <section className="w-full min-h-screen bg-white">
      {/* --- Green Gradient Header --- */}
      <div className="w-full bg-linear-to-r from-emerald-500 via-green-500 to-green-400 pt-10 pb-16 px-8 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="text-xs text-white/80 font-medium mb-6">
            <span>Home</span> <span className="mx-1">/</span>{" "}
            <span>Brands</span> <span className="mx-1">/</span>{" "}
            <span className="text-white">{brand?.name || "Brand"}</span>
          </div>

          {/* Title and Logo Area */}
          <div className="flex items-center gap-5">
            {/* Logo Box */}
            <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl shadow-sm p-3">
              <div className="w-full h-full bg-white rounded flex items-center justify-center overflow-hidden">
                {brand?.image ? (
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="object-contain w-full h-full"
                  />
                ) : (
                  <span className="font-bold text-black text-[10px]">LOGO</span>
                )}
              </div>
            </div>

            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-white tracking-wide mb-1 capitalize">
                {brand?.name || "Brand Name"}
              </h1>
              <p className="text-white/90 text-sm">
                Shop {brand?.name || "our"} products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-6 mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center text-gray-500 text-sm font-medium gap-2">
              <Filter className="w-4 h-4 fill-current" />
              Active Filters:
            </div>

            <div className="flex items-center gap-1.5 bg-purple-100/80 text-purple-600 px-3 py-1.5 rounded-full text-xs font-semibold">
              <Tag className="w-3.5 h-3.5" />
              {brand?.name || "Brand"}
              <button className="hover:bg-purple-200 rounded-full p-0.5 transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <button className="text-gray-400 text-sm hover:text-gray-600 underline underline-offset-2 transition-colors ml-2">
              Clear all
            </button>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-6">
          Showing {products?.length || 0} products
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products && products.length > 0 ? (
            products.map((product: any) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full">
              No products found for this brand.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
