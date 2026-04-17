"use server";

import { revalidateTag } from "next/cache";
import { decodeAuthUserToken } from "../utils";
import { getServerSession } from "next-auth";
import { nextAuthConfig } from "@/next-auth/nextAuth.config";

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
      revalidateTag("getUserCart", "default");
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

export async function createCashOrder(
  cartId: string,
  orderBodyObj: {
    shippingAddress: {
      details: string;
      phone: string;
      city: string;
      postalCode: string;
    };
  }
) {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v2/orders/${cartId}`,
        {
          method: "POST",
          headers: {
            token: userToken,
          },
          body: JSON.stringify(orderBodyObj),
        }
      );

      const data = await response.json();

      if (response.ok) {
        console.log("createCashOrder", data);
        return data;
      } else {
        return null;
      }
    } catch (error) {
      console.error("Creating cash order error:", error);
      throw error;
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}

export async function createOnlineOrder(
  cartId: string,
  orderBodyObj: {
    shippingAddress: {
      details: string;
      phone: string;
      city: string;
    };
  }
) {
  const userToken = await decodeAuthUserToken();

  if (userToken) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
        {
          method: "POST",
          headers: {
            token: userToken,
          },
          body: JSON.stringify(orderBodyObj),
        }
      );

      // console.log("createOnlineOrder res", response);

      const data = await response.json();

      if (response.ok) {
        // console.log("createOnlineOrder data", data);
        return data;
      } else {
        return null;
      }
    } catch (error) {
      console.error("Creating online order error", error);
      throw error;
    }
  } else {
    return new Error("Session Ended Please SignIn Again");
  }
}

export async function getUserOrders() {
  const session = await getServerSession(nextAuthConfig);
  const userID = (session?.user as any)?.id;

  if (userID) {
    try {
      const response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userID}`,
        {
          method: "GET",
        }
      );

      const data = await response.json();

      if (response.ok) {
        // console.log("orders data", data);
        return data;
      } else {
        return [];
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  } else {
    throw new Error("Session Ended Please SignIn Again");
  }
}
