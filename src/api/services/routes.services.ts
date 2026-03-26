import { categoryType, productType } from "../types";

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
