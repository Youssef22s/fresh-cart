import { decodeAuthUserToken } from "@/app/utils";
import { productType, categoryType, CartResponse, Brand, subcategoryType } from "../types";

export async function getAllProducts(): Promise<productType[] | undefined> {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/products?sort=-ratingsAverage&limit=10",
      { cache: "force-cache" }
    );
    const finalRes = await res.json();

    return finalRes.data;
  } catch (error) {
    return undefined;
  }
}

export async function getSpecificProduct(
  id: string
): Promise<productType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`
    );

    const finalRes = await res.json();
    return finalRes.data;
  } catch (error) {
    return undefined;
  }
}

export async function getRelatedProducts(
  category_id: string
): Promise<productType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?limit=5&sort=-ratingsAverage&category[in]=${category_id}`
    );

    const finalRes = await res.json();
    return finalRes.data;
  } catch (error) {
    return undefined;
  }
}

export async function getAllCategories(): Promise<categoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`
    );
    const finalRes = await res.json();
    return finalRes.data;
  } catch (error) {
    return undefined;
  }
}

export async function getUserCart(): Promise<CartResponse | Error | undefined> {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
        headers: { token: userToken },
        next: {
          tags: ["getUserCart"],
        },
      });
      const finalRes = await res.json();
      // console.log("Final response from user cart fetch", finalRes?.data);
      return finalRes.data;
    } catch (error) {
      return undefined;
    }
  } else {
    return undefined;
  }
}

export async function getBrands(): Promise<Brand[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);

    if (!res.ok) return undefined;

    const finalRes = await res.json();

    return finalRes?.data ?? [];
  } catch {
    return undefined;
  }
}

export async function getBrandDetails(brandId: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${brandId}`
    );
    if (!res.ok) return null;
    const finalRes = await res.json();
    return finalRes?.data || null;
  } catch {
    return null;
  }
}

export async function getBrandProducts(brandId: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`
    );
    if (!res.ok) return [];
    const finalRes = await res.json();
    return finalRes?.data || [];
  } catch {
    return [];
  }
}

export async function getCategories(): Promise<categoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`
    );

    if (!res.ok) return undefined;

    const finalRes = await res.json();
    return finalRes?.data ?? [];
  } catch {
    return undefined;
  }
}

export async function getSpecificCategory(
  categoryID: string
): Promise<categoryType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${categoryID}`
    );

    if (!res.ok) return undefined;

    const finalRes = await res.json();

    return finalRes.data;
  } catch {
    return undefined;
  }
}

export async function getSubForSpecificCategory(
  categoryID: string
): Promise<subcategoryType[] | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${categoryID}/subcategories`
    );

    if (!res.ok) return undefined;

    const finalRes = await res.json();

    return finalRes.data;
  } catch {
    return undefined;
  }
}
