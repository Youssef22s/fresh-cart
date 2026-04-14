"use server";

import { revalidateTag } from "next/cache";
import { decodeAuthUserToken } from "../utils";

export async function addProductToCart(id: string | undefined) {
  const bodyOBJ = { productId: id };
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const res = await fetch("https://ecommerce.routemisr.com/api/v2/cart", {
        method: "POST",
        headers: { token: userToken, "content-type": "application/json" },
        body: JSON.stringify(bodyOBJ),
      });
      const finalRes = await res.json();
      console.log(finalRes.numOfCartItems);
      return finalRes.numOfCartItems;
    } catch (error) {
      console.log("Cart Error", error);
      return null;
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}

export async function removeCartElement(productId: string) {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
        {
          method: "DELETE",
          headers: { token: userToken },
        }
      );
      if (res.ok) {
        const finalRes = await res.json();
        console.log(finalRes);
        revalidateTag("getUserCart", "default");
        return finalRes.numOfCartItems;
      } else {
        return null;
      }
    } catch (error) {
      console.log(error);
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}

export async function updateCartCount(productId: string, count: number) {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
        {
          method: "PUT",
          headers: {
            token: userToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ count }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update cart");
      }
      revalidateTag("getUserCart", "default");
      return data;
    } catch (error) {
      console.error("Cart update error:", error);
      throw error;
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}

export async function clearCart() {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v2/cart",
        {
          method: "DELETE",
          headers: {
            token: userToken,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to clear cart");
      }
      revalidateTag("getUserCart", "default");
      return data;
    } catch (error) {
      console.error("Clear cart error:", error);
      throw error;
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}
