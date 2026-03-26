"use server";

import { toast } from "sonner";
import { RegisterObjectType } from "./registerSchema";

export async function registerAction(data: RegisterObjectType) {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "post",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      }
    );
    if (res.ok) {
      return true;
    } else {
      const errorRes = await res.json();
      return errorRes;
    }
  } catch (error) {
    console.log("Error", error);
  }
}
