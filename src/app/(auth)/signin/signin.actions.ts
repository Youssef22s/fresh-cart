"use server";

import { cookies } from "next/headers";
import { SignInObjectType } from "./SignInSchema";

export async function signInAction(data: SignInObjectType) {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signin",
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      }
    );
    if (res.ok) {
      const finalRes = await res.json();
      const cookie = await cookies();
      cookie.set("tkn", finalRes.token, {
        httpOnly: true,
        maxAge: 60 * 60 * 12,
        sameSite: "lax",
        secure: true,
      });
      //   console.log(cookie.get("tkn")?.value);
      return true;
    } else {
      const errorRes = await res.json();
      return errorRes;
    }
  } catch (error) {
    console.log("Error", error);
  }
}