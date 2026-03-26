import { getAllProducts } from "@/api/services/routes.services";
import ProductCard from "./_components/productCard/ProductCard";
import HeroSection from "./_components/homePage/heroSection/heroSection";
import CategoriesSection from "./_components/homePage/categoriesSection/CategoriesSection";
import HomeSectionsError from "./_components/homePage/homeSectionsError/HomeSectionsError";
import { Suspense, lazy } from "react";
import CategoriesSectionLoader from "./_components/homePage/categoriesSection/CategoriesSectionLoader";

const CategoriesSectionLazyLoadedComp = lazy(
  () => import("./_components/homePage/categoriesSection/CategoriesSection")
);

export default async function page() {
  const allProducts = await getAllProducts();

  return (
    <>
      <section>
        <HeroSection />
      </section>
      <section>
        <Suspense fallback={<CategoriesSectionLoader/>}>
          <CategoriesSectionLazyLoadedComp />
        </Suspense>
        {/* <CategoriesSection /> */}
      </section>
      <section className="w-full max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-7 bg-[#16a34a] rounded-sm"></div>
          <h2 className="text-[26px] font-bold text-[#1e293b]">
            Featured <span className="text-[#16a34a]">Products</span>
          </h2>
        </div>
        {allProducts ? (
          <>
            {" "}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {allProducts?.map((product) => (
                <ProductCard product={product} key={product._id} />
              ))}
            </div>
          </>
        ) : (
          <HomeSectionsError title={"Products"} />
        )}
      </section>
    </>
  );
}
